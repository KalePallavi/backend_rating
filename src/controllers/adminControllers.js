// const User = require('../models/userModel');
// const Store = require('../models/storeModel');
// const Rating = require('../models/ratingModel');
// const { hashPassword } = require('../utils/hash');

// exports.dashboard = async (req, res) => {
//   try {
//     const totalUsers = await User.countAll();
//     const totalStores = await Store.countAll();
//     const totalRatings = await Rating.countAll();
//     res.json({ totalUsers, totalStores, totalRatings });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: 'Dashboard fetch failed' });
//   }
// };

// exports.createUser = async (req, res) => {
//   try {
//     const { name, email, password, address, role } = req.body;
//     const exist = await User.findByEmail(email);
//     if (exist) return res.status(400).json({ message: 'Email already exists' });
//     const hashed = await hashPassword(password);
//     const created = await User.create({ name, email, password: hashed, address, role: role || 'NORMAL_USER' });
//     res.json({ id: created.id, name, email, role: role || 'NORMAL_USER' });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: 'Create user failed' });
//   }
// };

// exports.listUsers = async (req, res) => {
//   try {
//     const filters = {
//       name: req.query.name,
//       email: req.query.email,
//       address: req.query.address,
//       role: req.query.role
//     };
//     const limit = parseInt(req.query.limit || '100', 10);
//     const offset = parseInt(req.query.offset || '0', 10);
//     const users = await User.list(filters, limit, offset);
//     res.json(users);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: 'List users failed' });
//   }
// };

// exports.getUserDetails = async (req, res) => {
//   try {
//     const id = req.params.id;
//     const user = await User.findById(id);
//     if (!user) return res.status(404).json({ message: 'User not found' });
//     // If store owner, also return rating (average of owner store)
//     if (user.role === 'STORE_OWNER' && user.store_id) {
//       const avg = await Rating.getAverageForStore(user.store_id);
//       user.store_rating = avg;
//     }
//     delete user.password;
//     res.json(user);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: 'Get user details failed' });
//   }
// };



const User = require('../models/userModel');
const Store = require('../models/storeModel');
const Rating = require('../models/ratingModel');
const { hashPassword } = require('../utils/hash');

exports.dashboard = async (req, res) => {
  try {
    const totalUsers = await User.countAll();
    const totalStores = await Store.countAll();
    const totalRatings = await Rating.countAll();
    res.json({ totalUsers, totalStores, totalRatings });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Dashboard fetch failed' });
  }
};

exports.createUser = async (req, res) => {
  try {
    const { name, email, password, address, role } = req.body;
    const exist = await User.findByEmail(email);
    if (exist) return res.status(400).json({ message: 'Email already exists' });

    const hashed = await hashPassword(password);
    const created = await User.create({
      name,
      email,
      password: hashed,
      address,
      role: role || 'NORMAL_USER'
    });

    res.json({ id: created.id, name, email, role: created.role });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Create user failed' });
  }
};

exports.listUsers = async (req, res) => {
  try {
    const filters = {
      name: req.query.name,
      email: req.query.email,
      address: req.query.address,
      role: req.query.role
    };
    const limit = parseInt(req.query.limit || '100', 10);
    const offset = parseInt(req.query.offset || '0', 10);

    const users = await User.list(filters, limit, offset);
    res.json(users);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'List users failed' });
  }
};

exports.getUserDetails = async (req, res) => {
  try {
    const id = req.params.id;
    const user = await User.findById(id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    // If store owner, also return rating (average of owner store)
    if (user.role === 'STORE_OWNER' && user.store_id) {
      const avg = await Rating.getAverageForStore(user.store_id);
      user.store_rating = avg;
    }

    if (user.password) delete user.password;
    res.json(user);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Get user details failed' });
  }
};
