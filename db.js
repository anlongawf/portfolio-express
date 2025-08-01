const mysql = require('mysql2/promise');
require('dotenv').config(); 
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: '3307',
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Tự tạo bảng nếu chưa có
async function initDB() {
  const createTableSQL = `
    CREATE TABLE IF NOT EXISTS messages (
      id INT PRIMARY KEY AUTO_INCREMENT,
      name VARCHAR(100) DEFAULT 'anonymous',
      message TEXT NOT NULL,
      device VARCHAR(255),
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `;
  const conn = await pool.getConnection();
  await conn.query(createTableSQL);
  conn.release();
  console.log('[✓] Table `messages` checked/created.');
}

initDB().catch(console.error);

module.exports = pool;
