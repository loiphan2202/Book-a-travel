import express from 'express';
import { getDashboardStats, getRecentBookings } from '../controllers/adminController.js';
import { authenticateToken, requireAdmin } from '../middleware/auth.js';

const router = express.Router();
router.get('/admin/bookings', authenticateToken, requireAdmin, getAllBookings);

router.get('/admin/stats', authenticateToken, requireAdmin, getDashboardStats);
router.get('/admin/bookings/recent', authenticateToken, requireAdmin, getRecentBookings);

export default router;
