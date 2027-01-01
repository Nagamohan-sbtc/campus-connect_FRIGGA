const User = require('../models/User');
const generateToken = require('../utils/generateToken');
const cleanUser = (user) => ({ id: user._id, name: user.name, email: user.email, role: user.role });

exports.register = async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) return res.status(400).json({ message: 'Name, email and password are required' });
  if (password.length < 6) return res.status(400).json({ message: 'Password must be at least 6 characters' });
  if (await User.findOne({ email: email.toLowerCase() })) return res.status(409).json({ message: 'Email is already registered' });
  const user = await User.create({ name, email, password, role: 'student' });
  res.status(201).json({ user: cleanUser(user), token: generateToken(user._id) });
};
exports.login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email: email?.toLowerCase() }).select('+password');
  if (!user || !(await user.matchPassword(password))) return res.status(401).json({ message: 'Invalid email or password' });
  res.json({ user: cleanUser(user), token: generateToken(user._id) });
};
exports.me = async (req, res) => res.json(cleanUser(req.user));
