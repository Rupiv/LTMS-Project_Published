import { Request, Response, NextFunction } from 'express';
import TrainingProgram from '../models/TrainingProgram';
import Batch from '../models/Batch';

export const createProgram = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const {
      title,
      description,
      type,
      duration,
      level,
      skills,
      objectives,
      expectedOutcomes,
      startDate,
      endDate,
      schedule,
      trainers,
      courses,
      sectorCode,
      jobRoleCode,
      maxTrainees,
    } = req.body;

    if (!title || !description || !type || !duration || !startDate || !endDate || !maxTrainees) {
      res.status(400).json({
        success: false,
        message: 'Please provide all required fields',
      });
      return;
    }

    const program = await TrainingProgram.create({
      title,
      description,
      type,
      duration,
      level,
      skills,
      objectives,
      expectedOutcomes,
      startDate,
      endDate,
      schedule,
      trainers,
      courses,
      sectorCode,
      jobRoleCode,
      maxTrainees,
      createdBy: req.user?.userId,
    });

    await program.populate('trainers courses');

    res.status(201).json({
      success: true,
      message: 'Training program created successfully',
      program,
    });
  } catch (error) {
    next(error);
  }
};

export const getAllPrograms = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { status, type, page = 1, limit = 10 } = req.query;

    let filter: any = {};
    if (status) filter.status = status;
    if (type) filter.type = type;

    const skip = (Number(page) - 1) * Number(limit);

    const programs = await TrainingProgram.find(filter)
      .populate('trainers')
      .populate('courses')
      .skip(skip)
      .limit(parseInt(limit as string))
      .exec();

    const total = await TrainingProgram.countDocuments(filter);

    res.status(200).json({
      success: true,
      programs,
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

export const getProgramById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const program = await TrainingProgram.findById(req.params.id)
      .populate('trainers')
      .populate('courses')
      .populate('batches');

    if (!program) {
      res.status(404).json({
        success: false,
        message: 'Program not found',
      });
      return;
    }

    res.status(200).json({
      success: true,
      program,
    });
  } catch (error) {
    next(error);
  }
};

export const updateProgram = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const {
      title,
      description,
      type,
      duration,
      level,
      skills,
      objectives,
      expectedOutcomes,
      startDate,
      endDate,
      schedule,
      trainers,
      courses,
      sectorCode,
      jobRoleCode,
      maxTrainees,
      status,
    } = req.body;

    const program = await TrainingProgram.findByIdAndUpdate(
      req.params.id,
      {
        title,
        description,
        type,
        duration,
        level,
        skills,
        objectives,
        expectedOutcomes,
        startDate,
        endDate,
        schedule,
        trainers,
        courses,
        sectorCode,
        jobRoleCode,
        maxTrainees,
        status,
      },
      { new: true }
    );

    if (!program) {
      res.status(404).json({
        success: false,
        message: 'Program not found',
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: 'Program updated successfully',
      program,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteProgram = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const program = await TrainingProgram.findByIdAndDelete(req.params.id);

    if (!program) {
      res.status(404).json({
        success: false,
        message: 'Program not found',
      });
      return;
    }

    await Batch.deleteMany({ program: req.params.id });

    res.status(200).json({
      success: true,
      message: 'Program deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};
