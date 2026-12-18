import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120,
    },
    subtitle: {
      type: String,
      default: '',
      trim: true,
      maxlength: 160,
    },
    description: {
      type: String,
      default: '',
      trim: true,
      maxlength: 1000,
    },
    tech: {
      type: [String],
      default: [],
    },
    category: {
      type: String,
      required: true,
      trim: true,
      default: 'Web Apps',
    },
    featured: {
      type: Boolean,
      default: false,
    },
    liveLink: {
      type: String,
      default: '',
      trim: true,
    },
    githubLink: {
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
    hasBrowserChrome: {
      type: Boolean,
      default: false,
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

export const Project = mongoose.model('Project', projectSchema);
