import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IAttendanceRecord {
  trainee?: mongoose.Types.ObjectId;
  status: 'Present' | 'Absent' | 'Late' | 'Excused';
  markedAt?: Date;
  markedBy?: mongoose.Types.ObjectId;
}

export interface ISession extends Document {
  batch: mongoose.Types.ObjectId;
  topic: string;
  trainer: mongoose.Types.ObjectId;
  venue: string;
  sessionDate: Date;
  startTime: string;
  endTime: string;
  sessionType: 'Physical' | 'Online';
  meetingLink?: string;
  description?: string;
  isCompleted: boolean;
  attendanceRecords?: IAttendanceRecord[];
  remarks?: string;
  createdAt: Date;
  updatedAt: Date;
}

const sessionSchema = new Schema<ISession>(
  {
    batch: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Batch',
      required: true,
    },
    topic: {
      type: String,
      required: true,
      trim: true,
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
    sessionDate: {
      type: Date,
      required: true,
    },
    startTime: {
      type: String,
      required: true,
    },
    endTime: {
      type: String,
      required: true,
    },
    sessionType: {
      type: String,
      enum: ['Physical', 'Online'],
      default: 'Physical',
    },
    meetingLink: String,
    description: String,
    isCompleted: {
      type: Boolean,
      default: false,
    },
    attendanceRecords: [
      {
        trainee: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'User',
        },
        status: {
          type: String,
          enum: ['Present', 'Absent', 'Late', 'Excused'],
          default: 'Absent',
        },
        markedAt: Date,
        markedBy: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'User',
        },
      },
    ],
    remarks: String,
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

const Session: Model<ISession> = mongoose.model<ISession>('Session', sessionSchema);

export default Session;
