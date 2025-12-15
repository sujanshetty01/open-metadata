# OpenMetadata Integration App

This project consists of a React frontend and a Node.js backend to interact with OpenMetadata.

## Structure

- `client/`: React + Vite + Tailwind CSS frontend.
- `server/`: Node.js + Express + TypeScript backend.

## Prerequisites

- OpenMetadata running on `http://localhost:8585`.
- Node.js installed.

## Getting Started

### 1. Start the Backend

```bash
cd server
npm install
npm run dev
```

The server runs on http://localhost:3001.

### 2. Start the Frontend

```bash
cd client
npm install
npm run dev
```

The frontend runs on http://localhost:5173.

## Features

- **Metadata Browser**: View database services from OpenMetadata.
- **Ingestion Control**: Upload metadata files to the server (triggering logic can be extended).
