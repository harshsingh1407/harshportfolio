import mongoose from 'mongoose';

const skillSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 60,
    },
    category: {
      type: String,
      required: true,
      enum: ['Frontend Engineering', 'Backend & Databases', 'Tools & Workflow'],
      default: 'Frontend Engineering',
    },
    iconKey: {
      type: String,
      default: 'code',
      trim: true,
    },
    color: {
      type: String,
      default: '#38BDF8',
      trim: true,
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

export const Skill = mongoose.model('Skill', skillSchema);
