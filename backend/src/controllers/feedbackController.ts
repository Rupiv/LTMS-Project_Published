import { Request, Response, NextFunction } from 'express';
import Feedback from '../models/Feedback';

export const createFeedback = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { batch, trainer, feedbackType, rating, comments, suggestions, isAnonymous, categories } = req.body;

    if (!batch || !feedbackType || !rating) {
      res.status(400).json({
        success: false,
        message: 'Please provide all required fields',
      });
      return;
    }

    const feedback = await Feedback.create({
      batch,
      trainer,
      trainee: isAnonymous ? null : req.user?.userId,
      feedbackType,
      rating,
      comments,
      suggestions,
      isAnonymous,
      categories,
    });

    await feedback.populate('batch trainer trainee');

    res.status(201).json({
      success: true,
      message: 'Feedback submitted successfully',
      feedback,
    });
  } catch (error) {
    next(error);
  }
};

export const getAllFeedback = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { batch, trainer, feedbackType, page = 1, limit = 10 } = req.query;

    let filter: any = {};
    if (batch) filter.batch = batch;
    if (trainer) filter.trainer = trainer;
    if (feedbackType) filter.feedbackType = feedbackType;

    const skip = (Number(page) - 1) * Number(limit);

    const feedback = await Feedback.find(filter)
      .populate('batch trainer trainee')
      .skip(skip)
      .limit(parseInt(limit as string))
      .exec();

    const total = await Feedback.countDocuments(filter);

    res.status(200).json({
      success: true,
      feedback,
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

export const getFeedbackById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const feedback = await Feedback.findById(req.params.id).populate('batch trainer trainee');

    if (!feedback) {
      res.status(404).json({
        success: false,
        message: 'Feedback not found',
      });
      return;
    }

    res.status(200).json({
      success: true,
      feedback,
    });
  } catch (error) {
    next(error);
  }
};

export const getBatchFeedbackSummary = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const batchId = req.params.batchId;

    const feedbackList = await Feedback.find({ batch: batchId }).populate('trainer');

    if (!feedbackList.length) {
      res.status(200).json({
        success: true,
        message: 'No feedback found for this batch',
        summary: {
          totalFeedback: 0,
          averageRating: 0,
          categories: {},
        },
      });
      return;
    }

    const averageRating = (feedbackList.reduce((sum, f) => sum + f.rating, 0) / feedbackList.length).toFixed(2);

    const categoryAverages: any = {};
    if (feedbackList[0].categories) {
      Object.keys(feedbackList[0].categories).forEach((key) => {
        const ratings = feedbackList
          .map((f) => (f.categories as any)?.[key])
          .filter((r) => r !== undefined);
        categoryAverages[key] = (ratings.reduce((sum: number, r: number) => sum + r, 0) / ratings.length).toFixed(2);
      });
    }

    res.status(200).json({
      success: true,
      message: 'Batch feedback summary',
      summary: {
        totalFeedback: feedbackList.length,
        averageRating,
        categories: categoryAverages,
      },
      feedback: feedbackList,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteFeedback = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const feedback = await Feedback.findByIdAndDelete(req.params.id);

    if (!feedback) {
      res.status(404).json({
        success: false,
        message: 'Feedback not found',
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: 'Feedback deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};
