const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/database');
const { validateEnv } = require('./config/env');
const errorHandler = require('./middleware/errorHandler');

dotenv.config();
validateEnv();

const app = express();

app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`);
  next();
});
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV,
    message: 'BodhiMind API is running'
  });
});

app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/sessions', require('./routes/sessionRoutes'));
app.use('/api/centers', require('./routes/centerRoutes'));
app.use('/api/journal', require('./routes/journalRoutes'));
app.use('/api/progress', require('./routes/progressRoutes'));
app.use('/api/mood', require('./routes/moodRoutes'));

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.path}`
  });
});

app.use(errorHandler);

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`\ BodhiMind API running on port ${PORT}`);
      console.log(` http://localhost:${PORT}`);
      console.log(` Health: http://localhost:${PORT}/api/health\n`);
    });
  } catch (error) {
    console.error('Server failed:', error.message);
    process.exit(1);
  }
};

// Handle errors
process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception:', err.message);
  process.exit(1);
});

process.on('unhandledRejection', (err) => {
  console.error('Unhandled Rejection:', err.message);
  process.exit(1);
});

startServer();

module.exports = app;