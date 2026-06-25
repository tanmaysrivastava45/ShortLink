import express from 'express';
import { createShortUrl, getMyUrls, deleteUrl } from '../controllers/urlController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', protect, createShortUrl);
router.get('/', protect, getMyUrls);
router.delete('/:id', protect, deleteUrl);

export default router;
