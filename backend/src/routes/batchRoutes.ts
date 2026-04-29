import express from 'express';
import {
  createBatch,
  getAllBatches,
  getBatchById,
  updateBatch,
  deleteBatch,
  addTraineeToBatch,
  removeTraineeFromBatch,
} from '../controllers/batchController';
import { authMiddleware, authorizeRoles } from '../middleware/auth';

const router = express.Router();

router.post('/', authMiddleware, authorizeRoles('admin'), createBatch);
router.get('/', authMiddleware, getAllBatches);
router.get('/:id', authMiddleware, getBatchById);
router.put('/:id', authMiddleware, authorizeRoles('admin'), updateBatch);
router.delete('/:id', authMiddleware, authorizeRoles('admin'), deleteBatch);
router.post('/:id/add-trainee', authMiddleware, authorizeRoles('admin'), addTraineeToBatch);
router.post('/:id/remove-trainee', authMiddleware, authorizeRoles('admin'), removeTraineeFromBatch);

export default router;
