const express = require('express');
const cors = require('cors');
require('dotenv').config();

const contactRoutes = require('./routes/email_routes');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Use the contact routes
app.use('/api', contactRoutes);

// Health check
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK' });
});

app.listen(PORT, () => {
  console.log(`API server running on port ${PORT}`);
});