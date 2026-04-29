import { Request, Response, NextFunction } from 'express';
import Session from '../models/Session';

export const createSession = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { batch, topic, trainer, venue, sessionDate, startTime, endTime, sessionType, meetingLink, description } = req.body;

    if (!batch || !topic || !trainer || !venue || !sessionDate || !startTime || !endTime) {
      res.status(400).json({
        success: false,
        message: 'Please provide all required fields',
      });
      return;
    }

    const session = await Session.create({
      batch,
      topic,
      trainer,
      venue,
      sessionDate,
      startTime,
      endTime,
      sessionType,
      meetingLink,
      description,
    });

    await session.populate('batch trainer');

    res.status(201).json({
      success: true,
      message: 'Session created successfully',
      session,
    });
  } catch (error) {
    next(error);
  }
};

export const getAllSessions = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { batch, isCompleted, page = 1, limit = 10 } = req.query;

    let filter: any = {};
    if (batch) filter.batch = batch;
    if (isCompleted !== undefined) filter.isCompleted = isCompleted === 'true';

    const skip = (Number(page) - 1) * Number(limit);

    const sessions = await Session.find(filter)
      .populate('batch trainer')
      .skip(skip)
      .limit(parseInt(limit as string))
      .exec();

    const total = await Session.countDocuments(filter);

    res.status(200).json({
      success: true,
      sessions,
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

export const getSessionById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const session = await Session.findById(req.params.id).populate('batch trainer attendanceRecords.trainee');

    if (!session) {
      res.status(404).json({
        success: false,
        message: 'Session not found',
      });
      return;
    }

    res.status(200).json({
      success: true,
      session,
    });
  } catch (error) {
    next(error);
  }
};

export const updateSession = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { topic, venue, sessionDate, startTime, endTime, sessionType, meetingLink, description, isCompleted } = req.body;

    const session = await Session.findByIdAndUpdate(
      req.params.id,
      {
        topic,
        venue,
        sessionDate,
        startTime,
        endTime,
        sessionType,
        meetingLink,
        description,
        isCompleted,
      },
      { new: true }
    );

    if (!session) {
      res.status(404).json({
        success: false,
        message: 'Session not found',
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: 'Session updated successfully',
      session,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteSession = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const session = await Session.findByIdAndDelete(req.params.id);

    if (!session) {
      res.status(404).json({
        success: false,
        message: 'Session not found',
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: 'Session deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

export const markAttendance = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { traineeId, status } = req.body;
    const { sessionId } = req.params;

    const session = await Session.findById(sessionId);

    if (!session) {
      res.status(404).json({
        success: false,
        message: 'Session not found',
      });
      return;
    }

    const attendanceIndex = session.attendanceRecords?.findIndex(
      (record) => record.trainee?.toString() === traineeId
    );

    if (attendanceIndex === undefined || attendanceIndex === -1) {
      session.attendanceRecords?.push({
        trainee: traineeId,
        status,
        markedAt: new Date(),
        markedBy: req.user?.userId,
      });
    } else {
      if (session.attendanceRecords) {
        session.attendanceRecords[attendanceIndex].status = status;
        session.attendanceRecords[attendanceIndex].markedAt = new Date();
      }
    }

    await session.save();

    res.status(200).json({
      success: true,
      message: 'Attendance marked successfully',
      session,
    });
  } catch (error) {
    next(error);
  }
};

export const getSessionAttendance = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const session = await Session.findById(req.params.id).populate('attendanceRecords.trainee');

    if (!session) {
      res.status(404).json({
        success: false,
        message: 'Session not found',
      });
      return;
    }

    res.status(200).json({
      success: true,
      attendanceRecords: session.attendanceRecords,
    });
  } catch (error) {
    next(error);
  }
};
