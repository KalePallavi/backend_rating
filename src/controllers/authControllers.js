const jwt = require('jsonwebtoken');
const User = require('../models/userModel');
const { hashPassword, comparePassword } = require('../utils/hash');
require('dotenv').config();

const signToken = (user) => {
  const payload = { id: user.id, email: user.email, role: user.role };
  return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });
};

exports.signup = async (req, res) => {
  try {
    const { name, email, address, password } = req.body;
    const exist = await User.findByEmail(email);
    if (exist) return res.status(400).json({ message: 'Email already in use' });

    const hashed = await hashPassword(password);
    const created = await User.create({ name, email, password: hashed, address, role: 'NORMAL_USER' });
    const token = signToken({ id: created.id, email, role: 'NORMAL_USER' });
    res.json({ user: { id: created.id, name, email, address, role: 'NORMAL_USER' }, token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Signup failed' });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findByEmail(email);
    if (!user) return res.status(400).json({ message: 'Invalid credentials' });
    const ok = await comparePassword(password, user.password);
    if (!ok) return res.status(400).json({ message: 'Invalid credentials' });
    const token = signToken(user);
    res.json({
      token,
      user: { id: user.id, name: user.name, email: user.email, address: user.address, role: user.role, store_id: user.store_id }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Login failed' });
  }
};
