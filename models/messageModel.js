const db = require('../db');

// Tạo tin nhắn mới
exports.createMessage = async ({ name, message, device }) => {
  const [result] = await db.execute(
    'INSERT INTO messages (name, message, device, created_at) VALUES (?, ?, ?, NOW())',
    [name, message, device]
  );
  return { id: result.insertId, name, message, device };
};

// Lấy danh sách tin nhắn mới nhất
exports.findAllSorted = async () => {
  const [rows] = await db.execute(
    'SELECT * FROM messages ORDER BY created_at DESC'
  );
  return rows;
};
