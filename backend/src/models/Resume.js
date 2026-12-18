import mongoose from 'mongoose';

// Strictly ONE active resume document at a time via unique key = 'active'
const resumeSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      required: true,
      unique: true,
      default: 'active',
      enum: ['active'],
    },
    originalName: {
      type: String,
      required: true,
      trim: true,
    },
    mimeType: {
      type: String,
      required: true,
      default: 'application/pdf',
    },
    size: {
      type: Number,
      required: true,
    },
    fileData: {
      type: Buffer,
      required: true,
      select: false,
    },
  },
  { timestamps: true }
);

export const Resume = mongoose.model('Resume', resumeSchema);
