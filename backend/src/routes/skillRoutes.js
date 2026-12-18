import express from 'express';
import { Skill } from '../models/Skill.js';
import { requireAuth } from '../middleware/auth.js';

const router = express.Router();

// GET /api/skills
router.get('/', async (_req, res) => {
  try {
    const skills = await Skill.find().sort({ order: 1, createdAt: -1 });
    res.json(skills);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to load skills.' });
  }
});

// POST /api/skills (protected)
router.post('/', requireAuth, async (req, res) => {
  try {
    const { name, category, iconKey, color } = req.body;
    if (!name || !String(name).trim()) {
      return res.status(400).json({ message: 'Skill name is required.' });
    }

    const firstSkill = await Skill.findOne().sort({ order: 1 }).select('order');
    if (firstSkill) {
      const shift = firstSkill.order <= 1 ? 2 - firstSkill.order : 1;
      await Skill.updateMany({}, { $inc: { order: shift } });
    }

    const skill = await Skill.create({
      name: String(name).trim(),
      category: category || 'Frontend Engineering',
      iconKey: String(iconKey || 'code').trim(),
      color: String(color || '#38BDF8').trim(),
      order: 1,
    });

    res.status(201).json(skill);
  } catch (err) {
    console.error('Create skill error:', err);
    res.status(400).json({ message: err.message || 'Failed to create skill.' });
  }
});

// PUT /api/skills/:id (protected)
router.put('/:id', requireAuth, async (req, res) => {
  try {
    const skill = await Skill.findById(req.params.id);
    if (!skill) {
      return res.status(404).json({ message: 'Skill not found.' });
    }

    const { name, category, iconKey, color, order } = req.body;
    if (name !== undefined) skill.name = String(name).trim();
    if (category !== undefined) skill.category = category;
    if (iconKey !== undefined) skill.iconKey = String(iconKey).trim();
    if (color !== undefined) skill.color = String(color).trim();
    if (order !== undefined && Number.isFinite(Number(order))) skill.order = Number(order);

    await skill.save();
    res.json(skill);
  } catch (err) {
    console.error('Update skill error:', err);
    res.status(400).json({ message: err.message || 'Failed to update skill.' });
  }
});

// DELETE /api/skills/:id (protected)
router.delete('/:id', requireAuth, async (req, res) => {
  try {
    const skill = await Skill.findByIdAndDelete(req.params.id);
    if (!skill) {
      return res.status(404).json({ message: 'Skill not found.' });
    }
    res.json({ message: 'Skill deleted.', id: req.params.id });
  } catch (err) {
    console.error('Delete skill error:', err);
    res.status(400).json({ message: 'Failed to delete skill.' });
  }
});

export default router;
