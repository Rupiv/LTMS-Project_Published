import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IFeedbackCategories {
  contentQuality?: number;
  trainerKnowledge?: number;
  engagement?: number;
  materials?: number;
  facilities?: number;
}

export interface IFeedback extends Document {
  batch: mongoose.Types.ObjectId;
  trainer?: mongoose.Types.ObjectId;
  trainee: mongoose.Types.ObjectId;
  feedbackType: 'SessionFeedback' | 'BatchFeedback' | 'TrainerFeedback';
  rating: number;
  comments?: string;
  suggestions?: string;
  isAnonymous: boolean;
  categories?: IFeedbackCategories;
  createdAt: Date;
}

const feedbackSchema = new Schema<IFeedback>(
  {
    batch: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Batch',
      required: true,
    },
    trainer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    trainee: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    feedbackType: {
      type: String,
      enum: ['SessionFeedback', 'BatchFeedback', 'TrainerFeedback'],
      required: true,
    },
    rating: {
      type: Number,
      min: 1,
      max: 5,
      required: true,
    },
    comments: String,
    suggestions: String,
    isAnonymous: {
      type: Boolean,
      default: false,
    },
    categories: {
      contentQuality: { type: Number, min: 1, max: 5 },
      trainerKnowledge: { type: Number, min: 1, max: 5 },
      engagement: { type: Number, min: 1, max: 5 },
      materials: { type: Number, min: 1, max: 5 },
      facilities: { type: Number, min: 1, max: 5 },
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

const Feedback: Model<IFeedback> = mongoose.model<IFeedback>('Feedback', feedbackSchema);

export default Feedback;
