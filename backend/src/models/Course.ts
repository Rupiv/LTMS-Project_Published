import mongoose, { Schema, Document, Model } from 'mongoose';

export interface ISyllabusModule {
  module: string;
  topics: string[];
  duration: number;
}

export interface ICourse extends Document {
  courseName: string;
  courseCode: string;
  description?: string;
  duration?: number;
  credits?: number;
  prerequisites?: string[];
  syllabus?: ISyllabusModule[];
  createdAt: Date;
  updatedAt: Date;
}

const courseSchema = new Schema<ICourse>(
  {
    courseName: {
      type: String,
      required: true,
      trim: true,
    },
    courseCode: {
      type: String,
      required: true,
      unique: true,
    },
    description: String,
    duration: Number,
    credits: Number,
    prerequisites: [String],
    syllabus: [
      {
        module: String,
        topics: [String],
        duration: Number,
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

const Course: Model<ICourse> = mongoose.model<ICourse>('Course', courseSchema);

export default Course;
