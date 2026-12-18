import jwt from 'jsonwebtoken';
import { Admin } from '../models/Admin.js';

export const requireAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : null;

    if (!token) {
      return res.status(401).json({ message: 'Authentication required.' });
    }

    const secret = process.env.JWT_SECRET;
    if (!secret) {
      return res.status(500).json({ message: 'Server JWT configuration missing.' });
    }

    const payload = jwt.verify(token, secret);
    const admin = await Admin.findById(payload.sub).select('-passwordHash');
    if (!admin) {
      return res.status(401).json({ message: 'Invalid or expired session.' });
    }

    req.admin = admin;
    next();
  } catch {
    return res.status(401).json({ message: 'Invalid or expired token.' });
  }
};
