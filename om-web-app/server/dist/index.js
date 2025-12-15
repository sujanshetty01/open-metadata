"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
const axios_1 = __importDefault(require("axios"));
const multer_1 = __importDefault(require("multer"));
const path_1 = __importDefault(require("path"));
const fs_1 = __importDefault(require("fs"));
dotenv_1.default.config();
const app = (0, express_1.default)();
const PORT = process.env.PORT || 3001;
const OM_API_URL = process.env.OM_API_URL || 'http://localhost:8585/api';
app.use((0, cors_1.default)());
app.use(express_1.default.json());
// Ensure upload directory exists
const UPLOAD_DIR = process.env.UPLOAD_DIR || path_1.default.join(__dirname, '..', 'uploads');
if (!fs_1.default.existsSync(UPLOAD_DIR)) {
    fs_1.default.mkdirSync(UPLOAD_DIR, { recursive: true });
}
const storage = multer_1.default.diskStorage({
    destination: (req, file, cb) => {
        cb(null, UPLOAD_DIR);
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + '-' + file.originalname);
    }
});
const upload = (0, multer_1.default)({ storage });
// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', openMetadataUrl: OM_API_URL });
});
// Proxy to OpenMetadata
app.get('/api/metadata/*', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const path = req.params[0];
        const response = yield axios_1.default.get(`${OM_API_URL}/${path}`, {
            params: req.query,
            headers: {
            // Add authorization if needed
            // 'Authorization': req.headers.authorization
            }
        });
        res.json(response.data);
    }
    catch (error) {
        console.error('Error proxying to OM:', error.message);
        if (error.response) {
            res.status(error.response.status).json(error.response.data);
        }
        else {
            res.status(500).json({ error: 'Failed to fetch from OpenMetadata' });
        }
    }
}));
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
