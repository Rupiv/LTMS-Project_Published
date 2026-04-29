import jwt from 'jsonwebtoken';
import { Types } from 'mongoose';

export const generateToken = (userId: string | Types.ObjectId, role: string): string => {
  return jwt.sign(
    { userId, role },
    process.env.JWT_SECRET || 'your-secret-key',
    { expiresIn: process.env.JWT_EXPIRY || '7d' }
  );
};

export const generateCertificateNumber = (): string => {
  const timestamp = Date.now();
  const random = Math.floor(Math.random() * 10000);
  return `CERT-${timestamp}-${random}`;
};

export const generateBatchCode = (programTitle: string, startDate: Date | string): string => {
  const date = new Date(startDate);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const random = Math.floor(Math.random() * 1000);
  return `BATCH-${programTitle.substring(0, 3).toUpperCase()}-${year}${month}-${random}`;
};

export const calculateAttendancePercentage = (totalSessions: number, sessionAttended: number): number => {
  if (totalSessions === 0) return 0;
  return Math.round((sessionAttended / totalSessions) * 100);
};
