import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const protect = asyncHandler(async (req, res, next) => {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) return res.status(401).json({ message: 'Sign in to continue.' });
  let payload;
  try { payload = jwt.verify(token, process.env.JWT_SECRET); }
  catch { return res.status(401).json({ message: 'Your session is invalid or expired. Please sign in again.' }); }
  const user = await User.findById(payload.sub).select('name email');
  if (!user) return res.status(401).json({ message: 'Account not found. Please sign in again.' });
  req.user = user;
  next();
});
