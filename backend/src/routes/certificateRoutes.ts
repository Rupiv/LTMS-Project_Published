import express from 'express';
import {
  generateCertificate,
  getAllCertificates,
  getCertificateById,
  verifyCertificate,
  revokeCertificate,
  downloadCertificate,
} from '../controllers/certificateController';
import { authMiddleware, authorizeRoles } from '../middleware/auth';

const router = express.Router();

router.post('/generate', authMiddleware, authorizeRoles('admin'), generateCertificate);
router.get('/', authMiddleware, getAllCertificates);
router.get('/:id', authMiddleware, getCertificateById);
router.get('/verify/:certificateNumber', verifyCertificate);
router.put('/:id/revoke', authMiddleware, authorizeRoles('admin'), revokeCertificate);
router.get('/:id/download', authMiddleware, downloadCertificate);

export default router;
