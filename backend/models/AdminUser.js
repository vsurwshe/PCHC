import { pool } from '../config/database.js';

const AdminUser = {
  // Find user by username
  async findByUsername(username) {
    const [rows] = await pool.execute(
      'SELECT * FROM admin_users WHERE username = ?',
      [username]
    );
    return rows[0] || null;
  },

  // Create new admin user
  async create(username, hashedPassword) {
    const [result] = await pool.execute(
      'INSERT INTO admin_users (username, password) VALUES (?, ?)',
      [username, hashedPassword]
    );
    return result.insertId;
  },

  // Get user by id
  async findById(id) {
    const [rows] = await pool.execute(
      'SELECT id, username, created_at FROM admin_users WHERE id = ?',
      [id]
    );
    return rows[0] || null;
  }
};

export default AdminUser;
