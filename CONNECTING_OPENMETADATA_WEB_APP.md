# Connecting OpenMetadata to a Custom Web App

This guide outlines the steps to connect a custom React/Node.js web application to a self-hosted OpenMetadata instance (running via Docker).

## 1. Architecture Overview

To avoid CORS issues and securely manage authentication, we use a **Backend-for-Frontend (BFF)** pattern:
*   **Frontend (React)**: Calls our local Express server.
*   **Backend (Express)**: Proxies requests to the OpenMetadata API, adding the necessary Authentication Token.

## 2. Prerequisites

*   **OpenMetadata** running locally (e.g., at `http://localhost:8585`).
*   **Node.js 18+** installed.
*   **JWT Bot Token**: Generated from OpenMetadata UI (**Settings > Bots > Ingestion Bot**).

## 3. Backend Implementation (Express)

Create a simple Express server to act as a proxy.

**`server/.env`**:
```env
PORT=3001
OM_API_URL=http://localhost:8585/api
OM_AUTH_TOKEN=<YOUR_JWT_TOKEN_HERE>
```

**`server/src/index.ts`** (Key Proxy Logic):
```typescript
import express from 'express';
import axios from 'axios';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(cors());

// Proxy Endpoint
app.get(/\/api\/metadata\/(.*)/, async (req, res) => {
    try {
        const path = (req.params as any)[0];
        const response = await axios.get(`${process.env.OM_API_URL}/${path}`, {
            params: req.query,
            headers: {
                'Authorization': `Bearer ${process.env.OM_AUTH_TOKEN}`,
            }
        });
        res.json(response.data);
    } catch (error: any) {
        res.status(error.response?.status || 500).json(error.response?.data || { error: error.message });
    }
});

app.listen(3001, () => console.log('Proxy server running on port 3001'));
```

## 4. Frontend Integration (React)

The frontend simply fetches data from the local proxy instead of directly from OpenMetadata.

**`client/src/components/MetadataBrowser.tsx`**:
```typescript
const fetchServices = async () => {
    // Call your local proxy, NOT localhost:8585 directly
    const response = await fetch('http://localhost:3001/api/metadata/v1/services/databaseServices');
    const data = await response.json();
    setServices(data.data || []);
};
```

## 5. End-to-End Workflow

1.  **Start OpenMetadata**: Ensure Docker containers are green.
2.  **Start Web App server**: `npm run dev` in `server/`.
3.  **Start Web App client**: `npm run dev` in `client/`.
4.  **Add a Service**:
    *   Go to OM UI (`localhost:8585`).
    *   Add a Service (e.g., "LocalPostgres" connecting to `openmetadata_postgresql:5432`).
5.  **View in App**: Refresh your React app. It calls the Proxy -> Proxy adds Token -> Proxy calls OM -> OM Returns Data -> App displays it.

## Troubleshooting

*   **401 Unauthorized**: Check `OM_AUTH_TOKEN` in `server/.env`.
*   **500 Internal Server Error**: Check server logs. Is OpenMetadata reachable?
*   **No Services Found**: Ensure you added a service in the OpenMetadata UI settings.
