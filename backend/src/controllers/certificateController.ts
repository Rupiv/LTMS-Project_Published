import { Request, Response, NextFunction } from 'express';
import Certificate from '../models/Certificate';
import Session from '../models/Session';
import Assessment from '../models/Assessment';
import { generateCertificateNumber, calculateAttendancePercentage } from '../utils/helpers';
import QRCode from 'qrcode';

export const generateCertificate = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { trainee, batch, program } = req.body;

    if (!trainee || !batch || !program) {
      res.status(400).json({
        success: false,
        message: 'Please provide all required fields',
      });
      return;
    }

    const sessions = await Session.find({ batch });
    const totalSessions = sessions.length;

    const attendanceRecords = sessions.reduce((count, session) => {
      const attendance = session.attendanceRecords?.find((record) => record.trainee?.toString() === trainee);
      return count + (attendance && attendance.status === 'Present' ? 1 : 0);
    }, 0);

    const attendancePercentage = calculateAttendancePercentage(totalSessions, attendanceRecords);

    const postAssessment = await Assessment.findOne({
      batch,
      trainee,
      assessmentType: 'PostAssessment',
    });

    const assessmentScore = postAssessment ? postAssessment.percentage : 0;

    if (attendancePercentage < 80) {
      res.status(400).json({
        success: false,
        message: 'Trainee does not meet attendance requirement (80%)',
      });
      return;
    }

    if (assessmentScore < 50) {
      res.status(400).json({
        success: false,
        message: 'Trainee did not pass the post-assessment',
      });
      return;
    }

    const certificateNumber = generateCertificateNumber();

    const certificate = await Certificate.create({
      certificateNumber,
      trainee,
      batch,
      program,
      attendancePercentage,
      assessmentScore,
      status: 'Issued',
      verificationStatus: 'Verified',
    });

    const qrData = JSON.stringify({
      certificateNumber,
      trainee,
      batch,
      issueDate: certificate.issueDate,
    });

    const qrCode = await QRCode.toDataURL(qrData);

    certificate.qrCode = qrCode;
    await certificate.save();

    await certificate.populate('trainee batch program');

    res.status(201).json({
      success: true,
      message: 'Certificate generated successfully',
      certificate,
    });
  } catch (error) {
    next(error);
  }
};

export const getAllCertificates = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { trainee, batch, status, page = 1, limit = 10 } = req.query;

    let filter: any = {};
    if (trainee) filter.trainee = trainee;
    if (batch) filter.batch = batch;
    if (status) filter.status = status;

    const skip = (Number(page) - 1) * Number(limit);

    const certificates = await Certificate.find(filter)
      .populate('trainee batch program')
      .skip(skip)
      .limit(parseInt(limit as string))
      .exec();

    const total = await Certificate.countDocuments(filter);

    res.status(200).json({
      success: true,
      certificates,
      pagination: {
        total,
        page: parseInt(page as string),
        limit: parseInt(limit as string),
        pages: Math.ceil(total / Number(limit)),
      },
    });
  } catch (error) {
    next(error);
  }
};

export const getCertificateById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const certificate = await Certificate.findById(req.params.id).populate('trainee batch program');

    if (!certificate) {
      res.status(404).json({
        success: false,
        message: 'Certificate not found',
      });
      return;
    }

    res.status(200).json({
      success: true,
      certificate,
    });
  } catch (error) {
    next(error);
  }
};

export const verifyCertificate = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { certificateNumber } = req.params;

    const certificate = await Certificate.findOne({ certificateNumber }).populate('trainee batch program');

    if (!certificate) {
      res.status(404).json({
        success: false,
        message: 'Certificate not found',
      });
      return;
    }

    res.status(200).json({
      success: true,
      certificate,
      verificationStatus: certificate.verificationStatus,
    });
  } catch (error) {
    next(error);
  }
};

export const revokeCertificate = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const certificate = await Certificate.findByIdAndUpdate(
      req.params.id,
      { status: 'Revoked', verificationStatus: 'Expired' },
      { new: true }
    );

    if (!certificate) {
      res.status(404).json({
        success: false,
        message: 'Certificate not found',
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: 'Certificate revoked successfully',
      certificate,
    });
  } catch (error) {
    next(error);
  }
};

export const downloadCertificate = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const certificate = await Certificate.findById(req.params.id);

    if (!certificate) {
      res.status(404).json({
        success: false,
        message: 'Certificate not found',
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: 'Certificate ready for download',
      certificateNumber: certificate.certificateNumber,
      qrCode: certificate.qrCode,
    });
  } catch (error) {
    next(error);
  }
};
