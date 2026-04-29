import express from 'express';
import {
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
  getTrainers,
  updateKYC,
} from '../controllers/userController';
import { authMiddleware, authorizeRoles } from '../middleware/auth';

const router = express.Router();

router.get('/', authMiddleware, authorizeRoles('admin'), getAllUsers);
router.get('/trainers', authMiddleware, getTrainers);
router.get('/:id', authMiddleware, getUserById);
router.put('/:id', authMiddleware, authorizeRoles('admin'), updateUser);
router.delete('/:id', authMiddleware, authorizeRoles('admin'), deleteUser);
router.put('/kyc/update', authMiddleware, updateKYC);

export default router;
