
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

// Load environment variables before importing database config
dotenv.config();

const sequelize = require('./config/database');

const app = express();
const PORT = process.env.PORT || 5000;

// =========================
// MIDDLEWARE
// =========================
app.use(cors());
app.use(express.json());

// =========================
// ROUTES
// =========================
app.use('/api/session', require('./routes/session'));

// Questions: GET /api/questions
app.use('/api/questions', require('./routes/questions'));

// Submit assessment: POST /api/submit
app.use('/api/submit', require('./routes/submit'));

// Get result: GET /api/result
app.use('/api/result', require('./routes/result'));

// Health check
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Career Compass API is running',
  });
});

// =========================
// DATABASE + SERVER
// =========================
const startServer = async () => {
  try {
    await sequelize.authenticate();
    console.log('Database connected successfully');

    await sequelize.sync({ alter: false, force: false });
    console.log('Database models synchronized');

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Unable to start server:', error);
    process.exit(1);
  }
};

startServer();
