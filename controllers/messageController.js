const messageModel = require('../models/messageModel');

// Gửi tin nhắn
exports.sendMessage = async (req, res) => {
  try {
    const userAgent = req.get('User-Agent') || 'Unknown device';

    const name = req.body.name?.trim() || 'anonymous';
    const message = req.body.message?.trim();

    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    const data = await messageModel.createMessage({
      name,
      message,
      device: userAgent,
    });

    res.json(data);
  } catch (err) {
    console.error('[sendMessage error]:', err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

// Lấy danh sách tin nhắn (mới nhất trước)
exports.getMessages = async (req, res) => {
  try {
    const messages = await messageModel.findAllSorted();
    res.json(messages);
  } catch (err) {
    console.error('[getMessages error]:', err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};
