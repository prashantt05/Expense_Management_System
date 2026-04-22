import express from 'express';
import { getExpenses, createExpense } from '../controllers/expenseController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/').get(protect, getExpenses).post(protect, createExpense);

export default router;
