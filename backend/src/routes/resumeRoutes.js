import express from 'express';
import { Resume } from '../models/Resume.js';
import { requireAuth } from '../middleware/auth.js';
import { uploadResume } from '../middleware/upload.js';

const router = express.Router();

// GET /api/resume — metadata of the single active resume
router.get('/', async (_req, res) => {
  try {
    const resume = await Resume.findOne({ key: 'active' }).select('-fileData');
    if (!resume) {
      return res.json(null);
    }
    return res.json({
      id: resume._id,
      originalName: resume.originalName,
      mimeType: resume.mimeType,
      size: resume.size,
      updatedAt: resume.updatedAt,
      downloadUrl: `/api/resume/download?v=${new Date(resume.updatedAt).getTime()}`,
      previewUrl: `/api/resume/download?inline=1&v=${new Date(resume.updatedAt).getTime()}`,
    });
  } catch (err) {
    console.error('Resume meta error:', err);
    return res.status(500).json({ message: 'Failed to load resume metadata.' });
  }
});

// PUT /api/resume — atomically replaces the single active resume (only 1 resume exists at any time)
router.put('/', requireAuth, uploadResume.single('resumeFile'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'Please select a PDF file to upload.' });
    }

    const resume = await Resume.findOneAndUpdate(
      { key: 'active' },
      {
        key: 'active',
        originalName: req.file.originalname,
        mimeType: req.file.mimetype,
        size: req.file.size,
        fileData: req.file.buffer,
      },
      { upsert: true, new: true, runValidators: true, setDefaultsOnInsert: true }
    ).select('-fileData');

    return res.json({
      message: 'Resume updated successfully.',
      resume: {
        id: resume._id,
        originalName: resume.originalName,
        mimeType: resume.mimeType,
        size: resume.size,
        updatedAt: resume.updatedAt,
        downloadUrl: `/api/resume/download?v=${new Date(resume.updatedAt).getTime()}`,
        previewUrl: `/api/resume/download?inline=1&v=${new Date(resume.updatedAt).getTime()}`,
      },
    });
  } catch (err) {
    console.error('Resume upload error:', err);
    return res.status(400).json({ message: err.message || 'Failed to upload resume.' });
  }
});

// DELETE /api/resume — removes the active resume
router.delete('/', requireAuth, async (_req, res) => {
  try {
    await Resume.deleteOne({ key: 'active' });
    return res.json({ message: 'Resume removed.' });
  } catch (err) {
    console.error('Resume delete error:', err);
    return res.status(500).json({ message: 'Failed to remove resume.' });
  }
});

export default router;
