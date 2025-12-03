const dbPool = require('./pool');

const UserQueries = {
  async insert(firstName, lastName, email, hashedPwd) {
    const sql = `
      INSERT INTO users (first_name, last_name, email, password) 
      VALUES ($1, $2, $3, $4) 
      RETURNING id, first_name, last_name, email, is_member, is_admin, created_at
    `;
    const result = await dbPool.query(sql, [firstName, lastName, email, hashedPwd]);
    return result.rows[0];
  },

  async getByEmail(email) {
    const sql = 'SELECT * FROM users WHERE email = $1';
    const result = await dbPool.query(sql, [email]);
    return result.rows[0] || null;
  },

  async getById(userId) {
    const sql = `
      SELECT id, first_name, last_name, email, is_member, is_admin 
      FROM users WHERE id = $1
    `;
    const result = await dbPool.query(sql, [userId]);
    return result.rows[0] || null;
  },

  async setMemberStatus(userId, status) {
    const sql = 'UPDATE users SET is_member = $1 WHERE id = $2 RETURNING *';
    const result = await dbPool.query(sql, [status, userId]);
    return result.rows[0];
  },

  async setAdminStatus(userId, status) {
    const sql = 'UPDATE users SET is_admin = $1 WHERE id = $2 RETURNING *';
    const result = await dbPool.query(sql, [status, userId]);
    return result.rows[0];
  }
};

const MessageQueries = {
  async insert(title, content, authorId) {
    const sql = `
      INSERT INTO messages (title, text, author_id) 
      VALUES ($1, $2, $3) 
      RETURNING *
    `;
    const result = await dbPool.query(sql, [title, content, authorId]);
    return result.rows[0];
  },

  async getAll() {
    const sql = `
      SELECT 
        m.id, 
        m.title, 
        m.text, 
        m.created_at, 
        m.author_id,
        u.first_name AS author_first, 
        u.last_name AS author_last
      FROM messages m
      INNER JOIN users u ON m.author_id = u.id
      ORDER BY m.created_at DESC
    `;
    const result = await dbPool.query(sql);
    return result.rows;
  },

  async removeById(messageId) {
    const sql = 'DELETE FROM messages WHERE id = $1';
    await dbPool.query(sql, [messageId]);
  }
};

module.exports = { UserQueries, MessageQueries };