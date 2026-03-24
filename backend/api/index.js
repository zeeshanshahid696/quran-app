// Minimal test for Vercel serverless
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');

const app = express();

app.use(helmet());
app.use(cors({ origin: '*' }));
app.use(express.json());

// Test pg module
app.get('/pg-test', (req, res) => {
  try {
    const pg = require('pg');
    res.json({ pgLoaded: true, pgVersion: pg.version || 'unknown' });
  } catch (error) {
    res.json({ pgLoaded: false, error: error.message });
  }
});

// Test database connection
app.get('/health', async (req, res) => {
  try {
    const { Sequelize } = require('sequelize');
    const sequelize = new Sequelize(process.env.DATABASE_URL, {
      dialect: 'postgres',
      logging: false,
      dialectOptions: {
        ssl: {
          require: true,
          rejectUnauthorized: false,
        },
      },
    });
    await sequelize.authenticate();
    res.json({ status: 'OK', database: 'connected', timestamp: new Date().toISOString() });
  } catch (error) {
    res.status(500).json({ status: 'ERROR', database: 'disconnected', error: error.message });
  }
});

app.get('/', (req, res) => {
  res.json({ name: 'Quran App API', version: '1.0.0' });
});

app.get('/test', (req, res) => {
  res.json({ success: true, message: 'Serverless working!', timestamp: new Date().toISOString() });
});

// Import all API routes
try {
  app.use('/api/auth', require('../routes/auth'));
  app.use('/api/users', require('../routes/users'));
  app.use('/api/quran', require('../routes/quran'));
  app.use('/api/translations', require('../routes/translations'));
  app.use('/api/tafsir', require('../routes/tafsir'));
  app.use('/api/audio', require('../routes/audio'));
  app.use('/api/bookmarks', require('../routes/bookmarks'));
  app.use('/api/memorization', require('../routes/memorization'));
  app.use('/api/search', require('../routes/search'));
  app.use('/api/themes', require('../routes/themes'));
  app.use('/api/payments', require('../routes/payments'));
  app.use('/api/subscriptions', require('../routes/subscriptions'));
  app.use('/api/gateways', require('../routes/gateways'));
  app.use('/api/admin', require('../routes/admin'));
  app.use('/api/ads', require('../routes/ads'));
  app.use('/api/notifications', require('../routes/notifications'));
  app.use('/api/calendar', require('../routes/calendar'));
  app.use('/api/analytics', require('../routes/analytics'));
} catch (error) {
  console.error('Error loading routes:', error);
}

// 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Not found' });
});

module.exports = app;
