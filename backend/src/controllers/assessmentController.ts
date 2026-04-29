import { Request, Response, NextFunction } from 'express';
import Assessment from '../models/Assessment';

export const createAssessment = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { batch, trainee, assessmentType, totalScore, maxScore, status, evaluatedBy, remarks, skillGaps, improvementAreas } = req.body;

    if (!batch || !trainee || !assessmentType) {
      res.status(400).json({
        success: false,
        message: 'Please provide all required fields',
      });
      return;
    }

    const percentage = maxScore ? ((totalScore / maxScore) * 100).toFixed(2) : 0;

    const assessment = await Assessment.create({
      batch,
      trainee,
      assessmentType,
      totalScore,
      maxScore,
      percentage,
      status,
      evaluatedBy: evaluatedBy || req.user?.userId,
      remarks,
      skillGaps,
      improvementAreas,
      evaluationDate: new Date(),
    });

    await assessment.populate('batch trainee evaluatedBy');

    res.status(201).json({
      success: true,
      message: 'Assessment created successfully',
      assessment,
    });
  } catch (error) {
    next(error);
  }
};

export const getAllAssessments = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { batch, trainee, assessmentType, status, page = 1, limit = 10 } = req.query;

    let filter: any = {};
    if (batch) filter.batch = batch;
    if (trainee) filter.trainee = trainee;
    if (assessmentType) filter.assessmentType = assessmentType;
    if (status) filter.status = status;

    const skip = (Number(page) - 1) * Number(limit);

    const assessments = await Assessment.find(filter)
      .populate('batch trainee evaluatedBy')
      .skip(skip)
      .limit(parseInt(limit as string))
      .exec();

    const total = await Assessment.countDocuments(filter);

    res.status(200).json({
      success: true,
      assessments,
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

export const getAssessmentById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const assessment = await Assessment.findById(req.params.id).populate('batch trainee evaluatedBy');

    if (!assessment) {
      res.status(404).json({
        success: false,
        message: 'Assessment not found',
      });
      return;
    }

    res.status(200).json({
      success: true,
      assessment,
    });
  } catch (error) {
    next(error);
  }
};

export const updateAssessment = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { totalScore, maxScore, status, remarks, skillGaps, improvementAreas } = req.body;

    const assessment = await Assessment.findById(req.params.id);

    if (!assessment) {
      res.status(404).json({
        success: false,
        message: 'Assessment not found',
      });
      return;
    }

    if (totalScore !== undefined) assessment.totalScore = totalScore;
    if (maxScore !== undefined) assessment.maxScore = maxScore;
    if (status) assessment.status = status;
    if (remarks !== undefined) assessment.remarks = remarks;
    if (skillGaps) assessment.skillGaps = skillGaps;
    if (improvementAreas) assessment.improvementAreas = improvementAreas;

    assessment.percentage = Number(((assessment.totalScore / assessment.maxScore) * 100).toFixed(2));

    await assessment.save();

    res.status(200).json({
      success: true,
      message: 'Assessment updated successfully',
      assessment,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteAssessment = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const assessment = await Assessment.findByIdAndDelete(req.params.id);

    if (!assessment) {
      res.status(404).json({
        success: false,
        message: 'Assessment not found',
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: 'Assessment deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

export const getTraineeAssessments = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const assessments = await Assessment.find({ trainee: req.params.traineeId }).populate('batch evaluatedBy');

    res.status(200).json({
      success: true,
      assessments,
    });
  } catch (error) {
    next(error);
  }
};
