// const Store = require('../models/storeModel');
// const Rating = require('../models/ratingModel');

// exports.createStore = async (req, res) => {
//   try {
//     const store = await Store.create(req.body);
//     res.json(store);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: 'Create store failed' });
//   }
// };

// exports.listStores = async (req, res) => {
//   try {
//     const filters = {
//       name: req.query.name,
//       address: req.query.address,
//       currentUserId: req.user ? req.user.id : 0
//     };
//     const limit = parseInt(req.query.limit || '100', 10);
//     const offset = parseInt(req.query.offset || '0', 10);
//     const stores = await Store.list(filters, limit, offset);
//     res.json(stores);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: 'List stores failed' });
//   }
// };

// exports.getStoreDetails = async (req, res) => {
//   try {
//     const id = req.params.id;
//     const store = await Store.findById(id);
//     if (!store) return res.status(404).json({ message: 'Store not found' });
//     const ratings = await Rating.getRatingsForStore(id);
//     const avg = await Rating.getAverageForStore(id);
//     res.json({ ...store, average_rating: avg, ratings });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: 'Get store details failed' });
//   }
// };


// src/controllers/ratingController.js
const pool = require("../config/db");

// -------------------------------------------------------------
// 1. Submit or Update Rating
// -------------------------------------------------------------
exports.submitOrUpdateRating = async (req, res) => {
  const { storeId, rating } = req.body;
  const userId = req.user.id; // comes from authMiddleware

  if (!storeId || !rating) {
    return res.status(400).json({ message: "Store ID and rating are required" });
  }

  if (rating < 1 || rating > 5) {
    return res.status(400).json({ message: "Rating must be between 1 and 5" });
  }

  try {
    const [rows] = await pool.query(
      "SELECT * FROM ratings WHERE user_id = ? AND store_id = ?",
      [userId, storeId]
    );

    if (rows.length > 0) {
      // Update existing rating
      await pool.query(
        "UPDATE ratings SET rating = ? WHERE user_id = ? AND store_id = ?",
        [rating, userId, storeId]
      );
      return res.json({ message: "✅ Rating updated successfully!" });
    } else {
      // Insert new rating
      await pool.query(
        "INSERT INTO ratings (user_id, store_id, rating) VALUES (?, ?, ?)",
        [userId, storeId, rating]
      );
      return res.json({ message: "✅ Rating submitted successfully!" });
    }
  } catch (error) {
    console.error("❌ Error submitting rating:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// -------------------------------------------------------------
// 2. Get all Ratings for a Store
// -------------------------------------------------------------
exports.getRatingsForStore = async (req, res) => {
  const { storeId } = req.params;

  try {
    const [ratings] = await pool.query(
      "SELECT r.id, r.rating, u.name AS userName, u.email " +
        "FROM ratings r JOIN users u ON r.user_id = u.id WHERE r.store_id = ?",
      [storeId]
    );

    const [avgResult] = await pool.query(
      "SELECT AVG(rating) AS avgRating FROM ratings WHERE store_id = ?",
      [storeId]
    );

    res.json({
      storeId,
      averageRating: avgResult[0].avgRating || 0,
      totalRatings: ratings.length,
      ratings,
    });
  } catch (error) {
    console.error("❌ Error fetching ratings:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// -------------------------------------------------------------
// 3. Get Users who Rated a Store (for Store Owner/Admin)
// -------------------------------------------------------------
exports.getUsersWhoRatedMyStore = async (req, res) => {
  const { storeId } = req.params;

  try {
    const [rows] = await pool.query(
      "SELECT u.id, u.name, u.email, r.rating " +
        "FROM ratings r JOIN users u ON r.user_id = u.id " +
        "WHERE r.store_id = ?",
      [storeId]
    );

    res.json({
      storeId,
      users: rows,
    });
  } catch (error) {
    console.error("❌ Error fetching users who rated store:", error);
    res.status(500).json({ message: "Server error" });
  }
};
