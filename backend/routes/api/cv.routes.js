import express from 'express';
import multer from 'multer';
import { formatCv } from '../../controllers/Cv.controller.js';

const router = express.Router();

const storage = multer.memoryStorage();
const upload = multer({ storage: storage });


router.post('/cv/format', upload.single('cvFile'), formatCv);

export default router;
