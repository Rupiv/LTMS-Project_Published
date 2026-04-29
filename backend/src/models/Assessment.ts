import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IAssessment extends Document {
  batch: mongoose.Types.ObjectId;
  trainee: mongoose.Types.ObjectId;
  assessmentType: 'PreAssessment' | 'PostAssessment' | 'Continuous';
  totalScore: number;
  maxScore: number;
  percentage: number;
  status: 'Pass' | 'Fail' | null;
  evaluationDate?: Date;
  evaluatedBy?: mongoose.Types.ObjectId;
  remarks?: string;
  skillGaps?: string[];
  improvementAreas?: string[];
  createdAt: Date;
  updatedAt: Date;
}

const assessmentSchema = new Schema<IAssessment>(
  {
    batch: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Batch',
      required: true,
    },
    trainee: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    assessmentType: {
      type: String,
      enum: ['PreAssessment', 'PostAssessment', 'Continuous'],
      required: true,
    },
    totalScore: {
      type: Number,
      default: 0,
    },
    maxScore: {
      type: Number,
      default: 100,
    },
    percentage: {
      type: Number,
      default: 0,
    },
    status: {
      type: String,
      enum: ['Pass', 'Fail'],
      default: null,
    },
    evaluationDate: Date,
    evaluatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    remarks: String,
    skillGaps: [String],
    improvementAreas: [String],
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

const Assessment: Model<IAssessment> = mongoose.model<IAssessment>('Assessment', assessmentSchema);

export default Assessment;
