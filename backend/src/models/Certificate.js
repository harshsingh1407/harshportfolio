import mongoose from 'mongoose';

const certificateSchema = new mongoose.Schema(
  {
    cname: {
      type: String,
      required: true,
      trim: true,
      maxlength: 160,
    },
    publisher: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120,
    },
    badge: {
      type: String,
      default: 'Verified',
      trim: true,
      maxlength: 60,
    },
    viewLink: {
      type: String,
      default: '',
      trim: true,
    },
    imageUrl: {
      type: String,
      default: '',
      trim: true,
    },
    mediaId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Media',
      default: null,
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

export const Certificate = mongoose.model('Certificate', certificateSchema);
