const User = require('../models/userModel');
const { hashPassword, comparePassword } = require('../utils/hash');

exports.getProfile = async (req, res) => {
  const u = req.user;
  res.json({ id: u.id, name: u.name, email: u.email, address: u.address, role: u.role, store_id: u.store_id });
};

exports.updatePassword = async (req, res) => {
  try {
    const { oldPassword, newPassword } = req.body;
    const ok = await comparePassword(oldPassword, req.user.password);
    if (!ok) return res.status(400).json({ message: 'Old password incorrect' });
    const hashed = await hashPassword(newPassword);
    await User.updatePassword(req.user.id, hashed);
    res.json({ message: 'Password updated' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to update password' });
  }
};
