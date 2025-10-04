// const pool = require('../config/db');

// const Rating = {
//   createOrUpdate: async ({ user_id, store_id, rating, comment = null }) => {
//     // Upsert: if user already rated this store, update; otherwise insert.
//     const [existing] = await pool.query(`SELECT id FROM ratings WHERE user_id = ? AND store_id = ?`, [user_id, store_id]);
//     if (existing.length) {
//       await pool.query(`UPDATE ratings SET rating = ?, comment = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?`, [rating, comment, existing[0].id]);
//       return { id: existing[0].id, user_id, store_id, rating, comment };
//     } else {
//       const [result] = await pool.query(`INSERT INTO ratings (user_id, store_id, rating, comment) VALUES (?, ?, ?, ?)`, [user_id, store_id, rating, comment]);
//       return { id: result.insertId, user_id, store_id, rating, comment };
//     }
//   },

//   getRatingsForStore: async (store_id) => {
//     const [rows] = await pool.query(
//       `SELECT r.*, u.name as user_name, u.email as user_email FROM ratings r JOIN users u ON u.id = r.user_id WHERE r.store_id = ? ORDER BY r.created_at DESC`,
//       [store_id]
//     );
//     return rows;
//   },

//   getRatingByUserAndStore: async (user_id, store_id) => {
//     const [rows] = await pool.query(`SELECT * FROM ratings WHERE user_id = ? AND store_id = ?`, [user_id, store_id]);
//     return rows[0];
//   },

//   countAll: async () => {
//     const [rows] = await pool.query(`SELECT COUNT(*) as total FROM ratings`);
//     return rows[0].total;
//   },

//   getUsersWhoRatedStore: async (store_id) => {
//     const [rows] = await pool.query(`SELECT u.id, u.name, u.email, r.rating, r.comment, r.created_at FROM ratings r JOIN users u ON u.id = r.user_id WHERE r.store_id = ?`, [store_id]);
//     return rows;
//   },

//   getAverageForStore: async (store_id) => {
//     const [rows] = await pool.query(`SELECT AVG(rating) as avg_rating FROM ratings WHERE store_id = ?`, [store_id]);
//     return rows[0].avg_rating || 0;
//   }
// };

// module.exports = Rating;




const db = require('../config/db');

class Rating {
  static async countAll() {
    const [rows] = await db.query('SELECT COUNT(*) as count FROM ratings');
    return rows[0].count;
  }

  static async getAverageForStore(storeId) {
    const [rows] = await db.query(
      'SELECT AVG(rating) as avgRating FROM ratings WHERE store_id = ?',
      [storeId]
    );
    return rows[0].avgRating || 0;
  }

  static async create({ user_id, store_id, rating, comment }) {
    const [result] = await db.query(
      'INSERT INTO ratings (user_id, store_id, rating, comment) VALUES (?, ?, ?, ?)',
      [user_id, store_id, rating, comment]
    );
    return { id: result.insertId, user_id, store_id, rating, comment };
  }
}

module.exports = Rating;
