/**
 * Quran App Backend API
 * Node.js/Express Server with comprehensive features
 */

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

const { sequelize } = require('./models');
const errorHandler = require('./middleware/errorHandler');

// Import Routes
const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users');
const quranRoutes = require('./routes/quran');
const translationRoutes = require('./routes/translations');
const tafsirRoutes = require('./routes/tafsir');
const audioRoutes = require('./routes/audio');
const bookmarkRoutes = require('./routes/bookmarks');
const memorizationRoutes = require('./routes/memorization');
const searchRoutes = require('./routes/search');
const themeRoutes = require('./routes/themes');
const paymentRoutes = require('./routes/payments');
const subscriptionRoutes = require('./routes/subscriptions');
const gatewayRoutes = require('./routes/gateways');
const adminRoutes = require('./routes/admin');
const adRoutes = require('./routes/ads');
const notificationRoutes = require('./routes/notifications');
const calendarRoutes = require('./routes/calendar');
const analyticsRoutes = require('./routes/analytics');

const app = express();
const PORT = process.env.PORT || 5000;
const NODE_ENV = process.env.NODE_ENV || 'development';

// Security Middleware
app.use(helmet({
  contentSecurityPolicy: false,
}));

// CORS Configuration
const corsOptions = {
  origin: '*',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
};

app.use(cors(corsOptions));
app.use(compression());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Logging
if (NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// Rate Limiting - disabled for serverless
if (NODE_ENV !== 'production' || !process.env.VERCEL) {
  const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    message: 'Too many requests from this IP, please try again later.',
    standardHeaders: true,
    legacyHeaders: false,
  });
  app.use('/api/', limiter);
}

// Health Check
app.get('/health', async (req, res) => {
  try {
    await sequelize.authenticate();
    res.json({
      status: 'OK',
      timestamp: new Date().toISOString(),
      environment: NODE_ENV,
      database: 'connected',
      version: '1.0.0',
    });
  } catch (error) {
    res.status(500).json({
      status: 'ERROR',
      timestamp: new Date().toISOString(),
      environment: NODE_ENV,
      database: 'disconnected',
      error: error.message,
    });
  }
});

// Root route
app.get('/', (req, res) => {
  res.json({
    name: 'Quran App API',
    version: '1.0.0',
    status: 'running',
    endpoints: {
      health: '/health',
      api: '/api',
    }
  });
});

// Simple test endpoint
app.get('/test', (req, res) => {
  res.json({
    success: true,
    message: 'Connection successful',
    timestamp: new Date().toISOString(),
  });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/quran', quranRoutes);
app.use('/api/translations', translationRoutes);
app.use('/api/tafsir', tafsirRoutes);
app.use('/api/audio', audioRoutes);
app.use('/api/bookmarks', bookmarkRoutes);
app.use('/api/memorization', memorizationRoutes);
app.use('/api/search', searchRoutes);
app.use('/api/themes', themeRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/subscriptions', subscriptionRoutes);
app.use('/api/gateways', gatewayRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/ads', adRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/calendar', calendarRoutes);
app.use('/api/analytics', analyticsRoutes);

// Static files for uploads
app.use('/uploads', express.static('uploads'));

// 404 Handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
    path: req.originalUrl,
  });
});

// Global Error Handler
app.use(errorHandler);

// Database Connection and Server Start (for local/traditional hosting)
const startServer = async () => {
  try {
    await sequelize.authenticate();
    console.log('Database connection established successfully.');
    
    app.listen(PORT, '0.0.0.0', () => {
      console.log(`
========================================
  Quran App Backend Server
========================================
  Environment: ${NODE_ENV}
  Port: ${PORT}
  
  Available endpoints:
  - Health:    http://localhost:${PORT}/health
  - API:       http://localhost:${PORT}/api
========================================
      `);
    });
  } catch (error) {
    console.error('Unable to start server:', error);
    process.exit(1);
  }
};

// Handle uncaught exceptions
process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception:', err);
  process.exit(1);
});

process.on('unhandledRejection', (err) => {
  console.error('Unhandled Rejection:', err);
  process.exit(1);
});

// For Vercel serverless - export app without starting server
if (process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME) {
  module.exports = app;
} else {
  startServer();
  module.exports = app;
}
