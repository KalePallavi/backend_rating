// const jwt = require('jsonwebtoken');
// const User = require('../models/userModel');
// require('dotenv').config();

// const authenticate = async (req, res, next) => {
//   try {
//     const authHeader = req.headers.authorization;
//     if (!authHeader || !authHeader.startsWith('Bearer ')) return res.status(401).json({ message: 'No token provided' });
//     const token = authHeader.split(' ')[1];
//     const payload = jwt.verify(token, process.env.JWT_SECRET);
//     // attach user info
//     const user = await User.findById(payload.id);
//     if (!user) return res.status(401).json({ message: 'Invalid token user not found' });
//     req.user = user;
//     next();
//   } catch (err) {
//     console.error(err);
//     return res.status(401).json({ message: 'Authentication failed' });
//   }
// };

// module.exports = authenticate;



const jwt = require('jsonwebtoken');

const authenticate = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ message: "No token provided" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // should contain user role
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
};

module.exports = authenticate;
