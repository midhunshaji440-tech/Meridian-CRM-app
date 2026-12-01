import User from '../models/User.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { createToken } from '../utils/token.js';

function authResponse(user) {
  return { token: createToken(user.id), user: { id: user.id, name: user.name, email: user.email } };
}

export const register = asyncHandler(async (req, res) => {
  if (await User.exists({ email: req.body.email })) return res.status(409).json({ message: 'An account with this email already exists.' });
  const user = await User.create({ name: req.body.name, email: req.body.email, password: req.body.password });
  res.status(201).json({ message: 'Your account is ready.', ...authResponse(user) });
});

export const login = asyncHandler(async (req, res) => {
  const user = await User.findOne({ email: req.body.email }).select('+password');
  if (!user || !(await user.comparePassword(req.body.password))) return res.status(401).json({ message: 'Email or password is incorrect.' });
  res.json({ message: 'Welcome back.', ...authResponse(user) });
});

export const me = asyncHandler(async (req, res) => {
  res.json({ user: { id: req.user.id, name: req.user.name, email: req.user.email } });
});
