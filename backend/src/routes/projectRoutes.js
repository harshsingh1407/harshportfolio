import express from 'express';
import { Project } from '../models/Project.js';
import { Media } from '../models/Media.js';
import { requireAuth } from '../middleware/auth.js';
import { uploadImage } from '../middleware/upload.js';

const router = express.Router();

const parseArrayField = (value) => {
  if (Array.isArray(value)) return value.map((v) => String(v).trim()).filter(Boolean);
  if (typeof value === 'string') {
    const trimmed = value.trim();
    if (!trimmed) return [];
    if (trimmed.startsWith('[')) {
      try {
        const parsed = JSON.parse(trimmed);
        if (Array.isArray(parsed)) return parsed.map((v) => String(v).trim()).filter(Boolean);
      } catch {
        // fall back to comma split
      }
    }
    return trimmed
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
  }
  return [];
};

const formatProject = (doc) => {
  const p = doc.toObject ? doc.toObject() : doc;
  return {
    ...p,
    image: p.mediaId ? `/api/media/${p.mediaId}` : p.imageUrl || '',
  };
};

// GET /api/projects
router.get('/', async (_req, res) => {
  try {
    const projects = await Project.find().sort({ order: 1, createdAt: -1 });
    res.json(projects.map(formatProject));
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to load projects.' });
  }
});

// POST /api/projects (protected)
router.post('/', requireAuth, uploadImage.single('imageFile'), async (req, res) => {
  try {
    const { name, subtitle, description, category, liveLink, githubLink, imageUrl } =
      req.body;

    if (!name || !String(name).trim()) {
      return res.status(400).json({ message: 'Project name is required.' });
    }

    let mediaId = null;
    if (req.file) {
      const media = await Media.create({
        originalName: req.file.originalname,
        mimeType: req.file.mimetype,
        size: req.file.size,
        data: req.file.buffer,
        folder: 'projects',
      });
      mediaId = media._id;
    }

    const firstProject = await Project.findOne().sort({ order: 1 }).select('order');
    if (firstProject) {
      const shift = firstProject.order <= 1 ? 2 - firstProject.order : 1;
      await Project.updateMany({}, { $inc: { order: shift } });
    }

    const project = await Project.create({
      name: String(name).trim(),
      subtitle: String(subtitle || '').trim(),
      description: String(description || '').trim(),
      tech: parseArrayField(req.body.tech),
      category: String(category || 'Web Apps').trim(),
      featured: req.body.featured === true || req.body.featured === 'true',
      liveLink: String(liveLink || '').trim(),
      githubLink: String(githubLink || '').trim(),
      imageUrl: mediaId ? '' : String(imageUrl || '').trim(),
      mediaId,
      hasBrowserChrome:
        req.body.hasBrowserChrome === true || req.body.hasBrowserChrome === 'true',
      order: 1,
    });

    res.status(201).json(formatProject(project));
  } catch (err) {
    console.error('Create project error:', err);
    res.status(400).json({ message: err.message || 'Failed to create project.' });
  }
});

// PUT /api/projects/:id (protected)
router.put('/:id', requireAuth, uploadImage.single('imageFile'), async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({ message: 'Project not found.' });
    }

    const { name, subtitle, description, category, liveLink, githubLink, imageUrl } =
      req.body;

    if (name !== undefined) project.name = String(name).trim();
    if (subtitle !== undefined) project.subtitle = String(subtitle).trim();
    if (description !== undefined) project.description = String(description).trim();
    if (req.body.tech !== undefined) project.tech = parseArrayField(req.body.tech);
    if (category !== undefined) project.category = String(category).trim();
    if (req.body.featured !== undefined) {
      project.featured = req.body.featured === true || req.body.featured === 'true';
    }
    if (liveLink !== undefined) project.liveLink = String(liveLink).trim();
    if (githubLink !== undefined) project.githubLink = String(githubLink).trim();
    if (req.body.hasBrowserChrome !== undefined) {
      project.hasBrowserChrome =
        req.body.hasBrowserChrome === true || req.body.hasBrowserChrome === 'true';
    }
    if (req.body.order !== undefined && Number.isFinite(Number(req.body.order))) {
      project.order = Number(req.body.order);
    }

    if (req.file) {
      const oldMediaId = project.mediaId;
      const media = await Media.create({
        originalName: req.file.originalname,
        mimeType: req.file.mimetype,
        size: req.file.size,
        data: req.file.buffer,
        folder: 'projects',
      });
      project.mediaId = media._id;
      project.imageUrl = '';
      if (oldMediaId) {
        await Media.findByIdAndDelete(oldMediaId).catch(() => {});
      }
    } else if (imageUrl !== undefined && String(imageUrl).trim() !== '') {
      const oldMediaId = project.mediaId;
      project.imageUrl = String(imageUrl).trim();
      project.mediaId = null;
      if (oldMediaId) {
        await Media.findByIdAndDelete(oldMediaId).catch(() => {});
      }
    }

    await project.save();
    res.json(formatProject(project));
  } catch (err) {
    console.error('Update project error:', err);
    res.status(400).json({ message: err.message || 'Failed to update project.' });
  }
});

// DELETE /api/projects/:id (protected)
router.delete('/:id', requireAuth, async (req, res) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id);
    if (!project) {
      return res.status(404).json({ message: 'Project not found.' });
    }
    if (project.mediaId) {
      await Media.findByIdAndDelete(project.mediaId).catch(() => {});
    }
    res.json({ message: 'Project deleted.', id: req.params.id });
  } catch (err) {
    console.error('Delete project error:', err);
    res.status(400).json({ message: 'Failed to delete project.' });
  }
});

export default router;
