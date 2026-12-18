import express from 'express';
import { Certificate } from '../models/Certificate.js';
import { Media } from '../models/Media.js';
import { requireAuth } from '../middleware/auth.js';
import { uploadImage } from '../middleware/upload.js';

const router = express.Router();

const formatCertificate = (doc) => {
  const c = doc.toObject ? doc.toObject() : doc;
  return {
    ...c,
    image: c.mediaId ? `/api/media/${c.mediaId}` : c.imageUrl || '',
  };
};

// GET /api/certificates
router.get('/', async (_req, res) => {
  try {
    const certificates = await Certificate.find().sort({ order: 1, createdAt: -1 });
    res.json(certificates.map(formatCertificate));
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to load certificates.' });
  }
});

// POST /api/certificates (protected)
router.post('/', requireAuth, uploadImage.single('imageFile'), async (req, res) => {
  try {
    const { cname, publisher, badge, viewLink, imageUrl } = req.body;
    if (!cname || !publisher) {
      return res.status(400).json({ message: 'Certificate name and publisher are required.' });
    }

    let mediaId = null;
    if (req.file) {
      const media = await Media.create({
        originalName: req.file.originalname,
        mimeType: req.file.mimetype,
        size: req.file.size,
        data: req.file.buffer,
        folder: 'certificates',
      });
      mediaId = media._id;
    }

    const firstCert = await Certificate.findOne().sort({ order: 1 }).select('order');
    if (firstCert) {
      const shift = firstCert.order <= 1 ? 2 - firstCert.order : 1;
      await Certificate.updateMany({}, { $inc: { order: shift } });
    }

    const cert = await Certificate.create({
      cname: String(cname).trim(),
      publisher: String(publisher).trim(),
      badge: String(badge || 'Verified').trim(),
      viewLink: String(viewLink || '').trim(),
      imageUrl: mediaId ? '' : String(imageUrl || '').trim(),
      mediaId,
      order: 1,
    });

    res.status(201).json(formatCertificate(cert));
  } catch (err) {
    console.error('Create certificate error:', err);
    res.status(400).json({ message: err.message || 'Failed to create certificate.' });
  }
});

// PUT /api/certificates/:id (protected)
router.put('/:id', requireAuth, uploadImage.single('imageFile'), async (req, res) => {
  try {
    const cert = await Certificate.findById(req.params.id);
    if (!cert) {
      return res.status(404).json({ message: 'Certificate not found.' });
    }

    const { cname, publisher, badge, viewLink, imageUrl, order } = req.body;
    if (cname !== undefined) cert.cname = String(cname).trim();
    if (publisher !== undefined) cert.publisher = String(publisher).trim();
    if (badge !== undefined) cert.badge = String(badge).trim();
    if (viewLink !== undefined) cert.viewLink = String(viewLink).trim();
    if (order !== undefined && Number.isFinite(Number(order))) cert.order = Number(order);

    if (req.file) {
      const oldMediaId = cert.mediaId;
      const media = await Media.create({
        originalName: req.file.originalname,
        mimeType: req.file.mimetype,
        size: req.file.size,
        data: req.file.buffer,
        folder: 'certificates',
      });
      cert.mediaId = media._id;
      cert.imageUrl = '';
      if (oldMediaId) {
        await Media.findByIdAndDelete(oldMediaId).catch(() => {});
      }
    } else if (imageUrl !== undefined && String(imageUrl).trim() !== '') {
      const oldMediaId = cert.mediaId;
      cert.imageUrl = String(imageUrl).trim();
      cert.mediaId = null;
      if (oldMediaId) {
        await Media.findByIdAndDelete(oldMediaId).catch(() => {});
      }
    }

    await cert.save();
    res.json(formatCertificate(cert));
  } catch (err) {
    console.error('Update certificate error:', err);
    res.status(400).json({ message: err.message || 'Failed to update certificate.' });
  }
});

// DELETE /api/certificates/:id (protected)
router.delete('/:id', requireAuth, async (req, res) => {
  try {
    const cert = await Certificate.findByIdAndDelete(req.params.id);
    if (!cert) {
      return res.status(404).json({ message: 'Certificate not found.' });
    }
    if (cert.mediaId) {
      await Media.findByIdAndDelete(cert.mediaId).catch(() => {});
    }
    res.json({ message: 'Certificate deleted.', id: req.params.id });
  } catch (err) {
    console.error('Delete certificate error:', err);
    res.status(400).json({ message: 'Failed to delete certificate.' });
  }
});

export default router;
