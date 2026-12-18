import express from 'express';
import { Experience } from '../models/Experience.js';
import { requireAuth } from '../middleware/auth.js';

const router = express.Router();

const parseList = (value, delimiter = ',') => {
  if (Array.isArray(value)) return value.map((v) => String(v).trim()).filter(Boolean);
  if (typeof value === 'string') {
    return value
      .split(delimiter)
      .map((s) => s.trim())
      .filter(Boolean);
  }
  return [];
};

// GET /api/experiences
router.get('/', async (_req, res) => {
  try {
    const experiences = await Experience.find().sort({ order: 1, createdAt: -1 });
    res.json(experiences);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to load experiences.' });
  }
});

// POST /api/experiences (protected)
router.post('/', requireAuth, async (req, res) => {
  try {
    const { role, company, period, type, active, points, tags } = req.body;
    if (!role || !company || !period) {
      return res.status(400).json({ message: 'Role, company, and period are required.' });
    }

    const firstExp = await Experience.findOne().sort({ order: 1 }).select('order');
    if (firstExp) {
      const shift = firstExp.order <= 1 ? 2 - firstExp.order : 1;
      await Experience.updateMany({}, { $inc: { order: shift } });
    }

    const exp = await Experience.create({
      role: String(role).trim(),
      company: String(company).trim(),
      period: String(period).trim(),
      type: String(type || 'Internship').trim(),
      active: Boolean(active),
      points: parseList(points, '\n'),
      tags: parseList(tags, ','),
      order: 1,
    });

    res.status(201).json(exp);
  } catch (err) {
    console.error('Create experience error:', err);
    res.status(400).json({ message: err.message || 'Failed to create experience.' });
  }
});

// PUT /api/experiences/:id (protected)
router.put('/:id', requireAuth, async (req, res) => {
  try {
    const exp = await Experience.findById(req.params.id);
    if (!exp) {
      return res.status(404).json({ message: 'Experience not found.' });
    }

    const { role, company, period, type, active, points, tags, order } = req.body;
    if (role !== undefined) exp.role = String(role).trim();
    if (company !== undefined) exp.company = String(company).trim();
    if (period !== undefined) exp.period = String(period).trim();
    if (type !== undefined) exp.type = String(type).trim();
    if (active !== undefined) exp.active = Boolean(active);
    if (points !== undefined) exp.points = parseList(points, '\n');
    if (tags !== undefined) exp.tags = parseList(tags, ',');
    if (order !== undefined && Number.isFinite(Number(order))) exp.order = Number(order);

    await exp.save();
    res.json(exp);
  } catch (err) {
    console.error('Update experience error:', err);
    res.status(400).json({ message: err.message || 'Failed to update experience.' });
  }
});

// DELETE /api/experiences/:id (protected)
router.delete('/:id', requireAuth, async (req, res) => {
  try {
    const exp = await Experience.findByIdAndDelete(req.params.id);
    if (!exp) {
      return res.status(404).json({ message: 'Experience not found.' });
    }
    res.json({ message: 'Experience deleted.', id: req.params.id });
  } catch (err) {
    console.error('Delete experience error:', err);
    res.status(400).json({ message: 'Failed to delete experience.' });
  }
});

export default router;
