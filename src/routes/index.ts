import express from 'express';
import apiRoutes from './api';
import authRoutes from './auth';

const router = express.Router();

// Mount API routes
router.use('/api', apiRoutes);

// Mount authentication routes
router.use('/auth', authRoutes);

export default router;