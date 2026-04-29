import express from 'express';
import {
  createAssessment,
  getAllAssessments,
  getAssessmentById,
  updateAssessment,
  deleteAssessment,
  getTraineeAssessments,
} from '../controllers/assessmentController';
import { authMiddleware, authorizeRoles } from '../middleware/auth';

const router = express.Router();

router.post('/', authMiddleware, authorizeRoles('admin', 'trainer'), createAssessment);
router.get('/', authMiddleware, getAllAssessments);
router.get('/:id', authMiddleware, getAssessmentById);
router.put('/:id', authMiddleware, authorizeRoles('admin', 'trainer'), updateAssessment);
router.delete('/:id', authMiddleware, authorizeRoles('admin'), deleteAssessment);
router.get('/trainee/:traineeId', authMiddleware, getTraineeAssessments);

export default router;
