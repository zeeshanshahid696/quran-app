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
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      scriptSrc: ["'self'"],
      imgSrc: ["'self'", "data:", "https:"],
    },
  },
}));

// CORS Configuration
const corsOptions = {
  origin: function (origin, callback) {
    const allowedOrigins = [
      process.env.ADMIN_PANEL_URL,
      process.env.MOBILE_APP_URL,
      'http://localhost:3000',
      'http://localhost:3030',
      'http://localhost:19006',
      'http://localhost:8081',
      // Allow local network IPs for testing
      /^http:\/\/192\.168\.\d+\.\d+(:\d+)?$/,
      /^http:\/\/10\.\d+\.\d+\.\d+(:\d+)?$/,
      // Allow serveo tunnels
      /^https:\/\/[a-z0-9-]+-86-98-144-77\.serveousercontent\.com$/,
      // Allow localtunnel
      /^https:\/\/[a-z0-9-]+\.loca\.lt$/,
    ].filter(Boolean);
    
    // Allow requests with no origin (mobile apps, curl, etc.)
    if (!origin) {
      callback(null, true);
      return;
    }
    
    if (allowedOrigins.some(allowed => 
      allowed instanceof RegExp ? allowed.test(origin) : allowed === origin
    )) {
      callback(null, true);
    } else {
      // In development, allow all origins
      if (process.env.NODE_ENV === 'development') {
        callback(null, true);
      } else {
        callback(new Error('Not allowed by CORS'));
      }
    }
  },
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
} else {
  app.use(morgan('combined'));
}

// Rate Limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP, please try again later.',
  standardHeaders: true,
  legacyHeaders: false,
});

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: 'Too many authentication attempts, please try again later.',
});

app.use('/api/', limiter);
app.use('/api/auth/login', authLimiter);
app.use('/api/auth/register', authLimiter);

// Health Check
app.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    environment: NODE_ENV,
    version: '1.0.0',
  });
});

// Root route - redirect to health
app.get('/', (req, res) => {
  res.json({
    name: 'Quran App API',
    version: '1.0.0',
    status: 'running',
    endpoints: {
      health: '/health',
      api: '/api',
      docs: 'See README.md for API documentation'
    }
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

// Database Connection and Server Start
const startServer = async () => {
  try {
    await sequelize.authenticate();
    console.log('Database connection established successfully.');
    
    // Sync database (in production, use migrations)
    // Disabled auto-sync to prevent foreign key errors
    // if (NODE_ENV === 'development') {
    //   await sequelize.sync({ alter: true });
    //   console.log('Database synchronized.');
    // }
    
    app.listen(PORT, '0.0.0.0', () => {
      console.log(`
========================================
  Quran App Backend Server
========================================
  Environment: ${NODE_ENV}
  Port: ${PORT}
  Database: ${process.env.DB_NAME}
  
  Available endpoints:
  - Health:    http://localhost:${PORT}/health
  - API:       http://localhost:${PORT}/api
  
  For local network testing:
  - Find your IP: ipconfig (Windows) or ifconfig (Mac/Linux)
  - Use: http://YOUR_IP:${PORT}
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

startServer();

module.exports = app;
rts = app;

// Simple test endpoint for connectivity
app.get('/test', (req, res) => {
  res.json({
    success: true,
    message: 'Connection successful',
    timestamp: new Date().toISOString(),
    ip: req.ip
  });
});
