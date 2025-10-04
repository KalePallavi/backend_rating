const pool = require('../config/db');

const Store = {
  create: async ({ name, email, address, owner_user_id }) => {
    const [result] = await pool.query(
      `INSERT INTO stores (name, email, address, owner_user_id) VALUES (?, ?, ?, ?)`,
      [name, email || null, address || null, owner_user_id || null]
    );
    return { id: result.insertId, name, email, address, owner_user_id };
  },

  findById: async (id) => {
    const [rows] = await pool.query(`SELECT * FROM stores WHERE id = ?`, [id]);
    return rows[0];
  },

  list: async (filters = {}, limit = 100, offset = 0) => {
    let query = `SELECT s.*, IFNULL(AVG(r.rating),0) as avg_rating,
                 (SELECT rating FROM ratings r2 WHERE r2.store_id = s.id AND r2.user_id = ?) as user_rating
                 FROM stores s LEFT JOIN ratings r ON r.store_id = s.id`;
    const params = [filters.currentUserId || 0]; // used to fetch user rating
    const conditions = [];
    if (filters.name) { conditions.push(`s.name LIKE ?`); params.push(`%${filters.name}%`); }
    if (filters.address) { conditions.push(`s.address LIKE ?`); params.push(`%${filters.address}%`); }
    if (conditions.length) query += ` WHERE ` + conditions.join(' AND ');
    query += ` GROUP BY s.id ORDER BY s.id DESC LIMIT ? OFFSET ?`;
    params.push(limit, offset);
    const [rows] = await pool.query(query, params);
    return rows;
  },

  countAll: async () => {
    const [rows] = await pool.query(`SELECT COUNT(*) as total FROM stores`);
    return rows[0].total;
  }
};

module.exports = Store;
