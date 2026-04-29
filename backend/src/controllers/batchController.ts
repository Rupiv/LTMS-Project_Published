import { Request, Response, NextFunction } from 'express';
import Batch from '../models/Batch';
import Session from '../models/Session';
import { generateBatchCode } from '../utils/helpers';

export const createBatch = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { batchName, program, startDate, endDate, trainer, venue, maxCapacity } = req.body;

    if (!batchName || !program || !startDate || !endDate || !trainer || !venue || !maxCapacity) {
      res.status(400).json({
        success: false,
        message: 'Please provide all required fields',
      });
      return;
    }

    const batchCode = generateBatchCode(batchName, startDate);

    const batch = await Batch.create({
      batchName,
      batchCode,
      program,
      startDate,
      endDate,
      trainer,
      venue,
      maxCapacity,
    });

    await batch.populate('program trainer');

    res.status(201).json({
      success: true,
      message: 'Batch created successfully',
      batch,
    });
  } catch (error) {
    next(error);
  }
};

export const getAllBatches = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { status, program, page = 1, limit = 10 } = req.query;

    let filter: any = {};
    if (status) filter.status = status;
    if (program) filter.program = program;

    const skip = (Number(page) - 1) * Number(limit);

    const batches = await Batch.find(filter)
      .populate('program trainer trainees')
      .skip(skip)
      .limit(parseInt(limit as string))
      .exec();

    const total = await Batch.countDocuments(filter);

    res.status(200).json({
      success: true,
      batches,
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

export const getBatchById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const batch = await Batch.findById(req.params.id)
      .populate('program trainer trainees sessions');

    if (!batch) {
      res.status(404).json({
        success: false,
        message: 'Batch not found',
      });
      return;
    }

    res.status(200).json({
      success: true,
      batch,
    });
  } catch (error) {
    next(error);
  }
};

export const updateBatch = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { batchName, program, startDate, endDate, trainer, venue, maxCapacity, status } = req.body;

    const batch = await Batch.findByIdAndUpdate(
      req.params.id,
      {
        batchName,
        program,
        startDate,
        endDate,
        trainer,
        venue,
        maxCapacity,
        status,
      },
      { new: true }
    );

    if (!batch) {
      res.status(404).json({
        success: false,
        message: 'Batch not found',
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: 'Batch updated successfully',
      batch,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteBatch = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const batch = await Batch.findByIdAndDelete(req.params.id);

    if (!batch) {
      res.status(404).json({
        success: false,
        message: 'Batch not found',
      });
      return;
    }

    await Session.deleteMany({ batch: req.params.id });

    res.status(200).json({
      success: true,
      message: 'Batch deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

export const addTraineeToBatch = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { traineeId } = req.body;

    const batch = await Batch.findByIdAndUpdate(
      req.params.id,
      { $addToSet: { trainees: traineeId } },
      { new: true }
    );

    if (!batch) {
      res.status(404).json({
        success: false,
        message: 'Batch not found',
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: 'Trainee added to batch',
      batch,
    });
  } catch (error) {
    next(error);
  }
};

export const removeTraineeFromBatch = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { traineeId } = req.body;

    const batch = await Batch.findByIdAndUpdate(
      req.params.id,
      { $pull: { trainees: traineeId } },
      { new: true }
    );

    if (!batch) {
      res.status(404).json({
        success: false,
        message: 'Batch not found',
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: 'Trainee removed from batch',
      batch,
    });
  } catch (error) {
    next(error);
  }
};
