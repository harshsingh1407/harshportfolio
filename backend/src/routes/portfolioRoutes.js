import express from 'express';
import { Project } from '../models/Project.js';
import { Skill } from '../models/Skill.js';
import { Experience } from '../models/Experience.js';
import { Certificate } from '../models/Certificate.js';
import { Resume } from '../models/Resume.js';
import { Media } from '../models/Media.js';

const router = express.Router();

const formatProject = (doc) => {
  const p = doc.toObject ? doc.toObject() : doc;
  return {
    ...p,
    image: p.mediaId ? `/api/media/${p.mediaId}` : p.imageUrl || '',
  };
};

const formatCertificate = (doc) => {
  const c = doc.toObject ? doc.toObject() : doc;
  return {
    ...c,
    image: c.mediaId ? `/api/media/${c.mediaId}` : c.imageUrl || '',
  };
};

// GET /api/portfolio — single public bootstrap payload
router.get('/portfolio', async (_req, res) => {
  try {
    const [projects, skills, experiences, certificates, resume] = await Promise.all([
      Project.find().sort({ order: 1, createdAt: -1 }),
      Skill.find().sort({ order: 1, createdAt: -1 }),
      Experience.find().sort({ order: 1, createdAt: -1 }),
      Certificate.find().sort({ order: 1, createdAt: -1 }),
      Resume.findOne({ key: 'active' }).select('-fileData'),
    ]);

    res.json({
      projects: projects.map(formatProject),
      skills,
      experiences,
      certificates: certificates.map(formatCertificate),
      resume: resume
        ? {
            originalName: resume.originalName,
            mimeType: resume.mimeType,
            size: resume.size,
            updatedAt: resume.updatedAt,
            downloadUrl: `/api/resume/download?v=${new Date(resume.updatedAt).getTime()}`,
          }
        : null,
    });
  } catch (err) {
    console.error('Portfolio fetch error:', err);
    res.status(500).json({ message: 'Failed to load portfolio data.' });
  }
});

// GET /api/media/:id — serve uploaded image from MongoDB
router.get('/media/:id', async (req, res) => {
  try {
    const media = await Media.findById(req.params.id);
    if (!media) {
      return res.status(404).json({ message: 'Image not found.' });
    }
    res.set('Content-Type', media.mimeType);
    res.set('Cache-Control', 'public, max-age=86400');
    return res.send(media.data);
  } catch {
    return res.status(404).json({ message: 'Image not found.' });
  }
});

// GET /api/resume/download — serve active resume PDF inline or download
router.get('/resume/download', async (req, res) => {
  try {
    const resume = await Resume.findOne({ key: 'active' }).select('+fileData');
    if (!resume) {
      return res.status(404).json({ message: 'No resume uploaded yet.' });
    }

    const disposition = req.query.inline === '1' ? 'inline' : 'attachment';
    const safeName = resume.originalName.replace(/[^\w.\- ]/g, '_');

    res.set('Content-Type', resume.mimeType || 'application/pdf');
    res.set('Content-Disposition', `${disposition}; filename="${safeName}"`);
    res.set('Content-Length', String(resume.size));
    return res.send(resume.fileData);
  } catch (err) {
    console.error('Resume download error:', err);
    return res.status(500).json({ message: 'Failed to download resume.' });
  }
});

export default router;
