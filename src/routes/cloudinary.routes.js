import { Router } from 'express';
import upload from '../config/multer.js';
import { uploadGambar } from '../controllers/cloudinary.js';

const router = Router();

router.post('/', upload.single('image'), uploadGambar);

export default router;
