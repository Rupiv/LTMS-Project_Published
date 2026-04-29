import { Request, Response, NextFunction } from 'express';
import User from '../models/User';

export const getAllUsers = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { role, isActive, page = 1, limit = 10 } = req.query;

    let filter: any = {};
    if (role) filter.role = role;
    if (isActive !== undefined) filter.isActive = isActive === 'true';

    const skip = (Number(page) - 1) * Number(limit);

    const users = await User.find(filter).skip(skip).limit(parseInt(limit as string)).exec();
    const total = await User.countDocuments(filter);

    res.status(200).json({
      success: true,
      users,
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

export const getUserById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      res.status(404).json({
        success: false,
        message: 'User not found',
      });
      return;
    }

    res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    next(error);
  }
};

export const updateUser = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { firstName, lastName, email, phone, role, isActive, address, qualifications, certifications, specializations, experience } = req.body;

    const user = await User.findByIdAndUpdate(
      req.params.id,
      {
        firstName,
        lastName,
        email,
        phone,
        role,
        isActive,
        address,
        qualifications,
        certifications,
        specializations,
        experience,
      },
      { new: true }
    );

    if (!user) {
      res.status(404).json({
        success: false,
        message: 'User not found',
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: 'User updated successfully',
      user,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteUser = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) {
      res.status(404).json({
        success: false,
        message: 'User not found',
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: 'User deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

export const getTrainers = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const trainers = await User.find({ role: 'trainer', isActive: true });

    res.status(200).json({
      success: true,
      trainers,
    });
  } catch (error) {
    next(error);
  }
};

export const updateKYC = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { aadharNumber, panNumber, bankAccount, bankIFSC } = req.body;

    const user = await User.findByIdAndUpdate(
      req.user?.userId,
      {
        kycData: {
          aadharNumber,
          panNumber,
          bankAccount,
          bankIFSC,
        },
      },
      { new: true }
    );

    res.status(200).json({
      success: true,
      message: 'KYC data updated successfully',
      user,
    });
  } catch (error) {
    next(error);
  }
};
