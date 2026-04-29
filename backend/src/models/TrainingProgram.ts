import mongoose, { Schema, Document, Model } from 'mongoose';

export interface ISchedule {
  daysPerWeek?: number;
  hoursPerDay?: number;
  sessionDays?: string[];
}

export interface ITrainingProgram extends Document {
  title: string;
  description: string;
  type: 'Online' | 'Offline' | 'Blended';
  duration: number;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  skills?: string[];
  objectives?: string[];
  expectedOutcomes?: string[];
  startDate: Date;
  endDate: Date;
  schedule?: ISchedule;
  trainers?: mongoose.Types.ObjectId[];
  batches?: mongoose.Types.ObjectId[];
  courses?: mongoose.Types.ObjectId[];
  sectorCode?: string;
  jobRoleCode?: string;
  maxTrainees: number;
  status: 'Draft' | 'Active' | 'Completed' | 'Cancelled';
  createdBy?: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const trainingProgramSchema = new Schema<ITrainingProgram>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    type: {
      type: String,
      enum: ['Online', 'Offline', 'Blended'],
      required: true,
    },
    duration: {
      type: Number,
      required: true,
      description: 'Duration in days',
    },
    level: {
      type: String,
      enum: ['Beginner', 'Intermediate', 'Advanced'],
      default: 'Beginner',
    },
    skills: [String],
    objectives: [String],
    expectedOutcomes: [String],
    startDate: {
      type: Date,
      required: true,
    },
    endDate: {
      type: Date,
      required: true,
    },
    schedule: {
      daysPerWeek: Number,
      hoursPerDay: Number,
      sessionDays: [String],
    },
    trainers: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
      },
    ],
    batches: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Batch',
      },
    ],
    courses: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Course',
      },
    ],
    sectorCode: {
      type: String,
      description: 'NSQF or SSC code',
    },
    jobRoleCode: String,
    maxTrainees: {
      type: Number,
      required: true,
    },
    status: {
      type: String,
      enum: ['Draft', 'Active', 'Completed', 'Cancelled'],
      default: 'Draft',
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
    updatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

const TrainingProgram: Model<ITrainingProgram> = mongoose.model<ITrainingProgram>(
  'TrainingProgram',
  trainingProgramSchema
);

export default TrainingProgram;
