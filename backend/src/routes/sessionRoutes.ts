import express from 'express';
import {
  createSession,
  getAllSessions,
  getSessionById,
  updateSession,
  deleteSession,
  markAttendance,
  getSessionAttendance,
} from '../controllers/sessionController';
import { authMiddleware, authorizeRoles } from '../middleware/auth';

const router = express.Router();

router.post('/', authMiddleware, authorizeRoles('admin', 'trainer'), createSession);
router.get('/', authMiddleware, getAllSessions);
router.get('/:id', authMiddleware, getSessionById);
router.put('/:id', authMiddleware, authorizeRoles('admin', 'trainer'), updateSession);
router.delete('/:id', authMiddleware, authorizeRoles('admin', 'trainer'), deleteSession);
router.post('/:sessionId/mark-attendance', authMiddleware, authorizeRoles('trainer'), markAttendance);
router.get('/:id/attendance', authMiddleware, getSessionAttendance);

export default router;
