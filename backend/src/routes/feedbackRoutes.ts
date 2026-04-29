import express from 'express';
import {
  createFeedback,
  getAllFeedback,
  getFeedbackById,
  getBatchFeedbackSummary,
  deleteFeedback,
} from '../controllers/feedbackController';
import { authMiddleware, authorizeRoles } from '../middleware/auth';

const router = express.Router();

router.post('/', authMiddleware, createFeedback);
router.get('/', authMiddleware, getAllFeedback);
router.get('/:id', authMiddleware, getFeedbackById);
router.get('/batch/:batchId/summary', authMiddleware, getBatchFeedbackSummary);
router.delete('/:id', authMiddleware, authorizeRoles('admin'), deleteFeedback);

export default router;
