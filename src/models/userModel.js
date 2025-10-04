const pool = require('../config/db');

const User = {
  create: async (user) => {
    const { name, email, password, address, role, store_id } = user;
    const [result] = await pool.query(
      `INSERT INTO users (name, email, password, address, role, store_id) VALUES (?, ?, ?, ?, ?, ?)`,
      [name, email, password, address || null, role || 'NORMAL_USER', store_id || null]
    );
    return { id: result.insertId, ...user };
  },

  findByEmail: async (email) => {
    const [rows] = await pool.query(`SELECT * FROM users WHERE email = ?`, [email]);
    return rows[0];
  },

  findById: async (id) => {
    const [rows] = await pool.query(`SELECT * FROM users WHERE id = ?`, [id]);
    return rows[0];
  },

  updatePassword: async (id, hashedPassword) => {
    await pool.query(`UPDATE users SET password = ? WHERE id = ?`, [hashedPassword, id]);
    return true;
  },

  list: async (filters = {}, limit = 100, offset = 0) => {
    let query = `SELECT id, name, email, address, role, store_id FROM users`;
    const conditions = [];
    const params = [];
    if (filters.name) { conditions.push(`name LIKE ?`); params.push(`%${filters.name}%`); }
    if (filters.email) { conditions.push(`email LIKE ?`); params.push(`%${filters.email}%`); }
    if (filters.address) { conditions.push(`address LIKE ?`); params.push(`%${filters.address}%`); }
    if (filters.role) { conditions.push(`role = ?`); params.push(filters.role); }
    if (conditions.length) query += ` WHERE ` + conditions.join(' AND ');
    query += ` ORDER BY id DESC LIMIT ? OFFSET ?`;
    params.push(limit, offset);
    const [rows] = await pool.query(query, params);
    return rows;
  },

  countAll: async () => {
    const [rows] = await pool.query(`SELECT COUNT(*) as total FROM users`);
    return rows[0].total;
  }
};

module.exports = User;
