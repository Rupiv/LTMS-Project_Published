import mongoose, { Schema, Document, Model } from 'mongoose';

export interface ICertificate extends Document {
  certificateNumber: string;
  trainee: mongoose.Types.ObjectId;
  batch: mongoose.Types.ObjectId;
  program: mongoose.Types.ObjectId;
  issueDate: Date;
  qrCode?: string;
  certificatePath?: string;
  attendancePercentage: number;
  assessmentScore: number;
  status: 'Issued' | 'Revoked' | 'Pending';
  verificationStatus: 'Verified' | 'NotVerified' | 'Expired';
  linkedWithNSDC: boolean;
  nsdcVerificationId?: string;
  createdAt: Date;
  updatedAt: Date;
}

const certificateSchema = new Schema<ICertificate>(
  {
    certificateNumber: {
      type: String,
      required: true,
      unique: true,
    },
    trainee: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    batch: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Batch',
      required: true,
    },
    program: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'TrainingProgram',
      required: true,
    },
    issueDate: {
      type: Date,
      default: Date.now,
    },
    qrCode: String,
    certificatePath: String,
    attendancePercentage: {
      type: Number,
      required: true,
    },
    assessmentScore: {
      type: Number,
      required: true,
    },
    status: {
      type: String,
      enum: ['Issued', 'Revoked', 'Pending'],
      default: 'Pending',
    },
    verificationStatus: {
      type: String,
      enum: ['Verified', 'NotVerified', 'Expired'],
      default: 'NotVerified',
    },
    linkedWithNSDC: {
      type: Boolean,
      default: false,
    },
    nsdcVerificationId: String,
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

const Certificate: Model<ICertificate> = mongoose.model<ICertificate>('Certificate', certificateSchema);

export default Certificate;
