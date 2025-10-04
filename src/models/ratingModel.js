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
