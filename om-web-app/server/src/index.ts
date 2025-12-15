import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import axios from 'axios';
import multer from 'multer';
import path from 'path';
import fs from 'fs';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;
const OM_API_URL = process.env.OM_API_URL || 'http://localhost:8585/api';

app.use(cors());
app.use(express.json());

// Ensure upload directory exists
const UPLOAD_DIR = process.env.UPLOAD_DIR || path.join(__dirname, '..', 'uploads');
if (!fs.existsSync(UPLOAD_DIR)) {
    fs.mkdirSync(UPLOAD_DIR, { recursive: true });
}

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, UPLOAD_DIR);
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + '-' + file.originalname);
    }
});

const upload = multer({ storage });

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', openMetadataUrl: OM_API_URL });
});

// Proxy to OpenMetadata
app.get(/\/api\/metadata\/(.*)/, async (req, res) => {
    try {
        const requestPath = (req.params as any)[0];
        const response = await axios.get(`${OM_API_URL}/${requestPath}`, {
            params: req.query,
            headers: {
                'Authorization': `Bearer ${process.env.OM_AUTH_TOKEN}`,
                'Content-Type': 'application/json'
            }
        });
        res.json(response.data);
    } catch (error: any) {
        console.error('Error proxying to OM:', error.message);
        if (error.response) {
            console.error('OM Response Status:', error.response.status);
            console.error('OM Response Data:', JSON.stringify(error.response.data));
            res.status(error.response.status).json(error.response.data);
        } else {
            console.error('No response received from OM or other error:', error);
            res.status(500).json({ error: 'Failed to fetch from OpenMetadata', details: error.message });
        }
    }
});

// File upload endpoint
app.post('/api/upload', upload.single('file'), (req, res) => {
    if (!req.file) {
        return res.status(400).json({ error: 'No file uploaded' });
    }
    res.json({
        message: 'File uploaded successfully',
        filename: req.file.filename,
        path: req.file.path
    });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
