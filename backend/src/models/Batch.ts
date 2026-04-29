import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IBatch extends Document {
  batchName: string;
  batchCode: string;
  program: mongoose.Types.ObjectId;
  startDate: Date;
  endDate: Date;
  trainer: mongoose.Types.ObjectId;
  venue: string;
  maxCapacity: number;
  trainees?: mongoose.Types.ObjectId[];
  status: 'Scheduled' | 'InProgress' | 'Completed' | 'Cancelled';
  sessions?: mongoose.Types.ObjectId[];
  createdAt: Date;
  updatedAt: Date;
}

const batchSchema = new Schema<IBatch>(
  {
    batchName: {
      type: String,
      required: true,
      trim: true,
    },
    batchCode: {
      type: String,
      required: true,
      unique: true,
    },
    program: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'TrainingProgram',
      required: true,
    },
    startDate: {
      type: Date,
      required: true,
    },
    endDate: {
      type: Date,
      required: true,
    },
    trainer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    venue: {
      type: String,
      required: true,
    },
    maxCapacity: {
      type: Number,
      required: true,
    },
    trainees: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
      },
    ],
    status: {
      type: String,
      enum: ['Scheduled', 'InProgress', 'Completed', 'Cancelled'],
      default: 'Scheduled',
    },
    sessions: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Session',
      },
    ],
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

const Batch: Model<IBatch> = mongoose.model<IBatch>('Batch', batchSchema);

export default Batch;
