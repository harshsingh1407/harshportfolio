import mongoose from 'mongoose';

const mediaSchema = new mongoose.Schema(
  {
    originalName: {
      type: String,
      required: true,
      trim: true,
    },
    mimeType: {
      type: String,
      required: true,
      trim: true,
    },
    size: {
      type: Number,
      required: true,
    },
    data: {
      type: Buffer,
      required: true,
    },
    folder: {
      type: String,
      enum: ['projects', 'certificates', 'general'],
      default: 'general',
    },
  },
  { timestamps: true }
);

export const Media = mongoose.model('Media', mediaSchema);
