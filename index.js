const express = require('express');
const app = express();
const cors = require('cors');
const messageRoutes = require('./routes/messageRoutes');
app.use(cors()); 
app.use(express.json());
app.use('/api/messages', messageRoutes);

const PORT = 3001;
app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
