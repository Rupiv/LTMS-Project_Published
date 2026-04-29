import express from 'express';
import {
  createProgram,
  getAllPrograms,
  getProgramById,
  updateProgram,
  deleteProgram,
} from '../controllers/programController';
import { authMiddleware, authorizeRoles } from '../middleware/auth';

const router = express.Router();

router.post('/', authMiddleware, authorizeRoles('admin'), createProgram);
router.get('/', authMiddleware, getAllPrograms);
router.get('/:id', authMiddleware, getProgramById);
router.put('/:id', authMiddleware, authorizeRoles('admin'), updateProgram);
router.delete('/:id', authMiddleware, authorizeRoles('admin'), deleteProgram);

export default router;
