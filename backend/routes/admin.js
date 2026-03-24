/**
 * Admin Routes
 * Admin panel API endpoints
 */

const express = require('express');
const router = express.Router();
const { Op } = require('sequelize');

const User = require('../models/User');
const Subscription = require('../models/Subscription');
const SystemSetting = require('../models/SystemSetting');
const { authenticate, requireAdmin } = require('../middleware/auth');

// All admin routes require authentication and admin role
router.use(authenticate);
router.use(requireAdmin);

// ============================================
// DASHBOARD STATS
// ============================================
router.get('/stats', async (req, res) => {
  try {
    const totalUsers = await User.count();
    const activeSubscribers = await Subscription.count({
      where: { status: 'active' }
    });
    const totalRevenue = await Subscription.sum('price', {
      where: { status: 'active' }
    }) || 0;
    
    const newUsersToday = await User.count({
      where: {
        createdAt: {
          [Op.gte]: new Date(new Date().setHours(0, 0, 0, 0))
        }
      }
    });

    const subscriptionBreakdown = await Subscription.findAll({
      where: { status: 'active' },
      attributes: [
        'plan',
        [require('sequelize').fn('COUNT', 'id'), 'count']
      ],
      group: ['plan']
    });

    res.json({
      success: true,
      data: {
        totalUsers,
        activeSubscribers,
        totalRevenue,
        newUsersToday,
        subscriptionBreakdown
      }
    });
  } catch (error) {
    console.error('Admin stats error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch stats' });
  }
});

// ============================================
// USER MANAGEMENT
// ============================================
router.get('/users', async (req, res) => {
  try {
    const { page = 1, limit = 20, search, role, status } = req.query;
    const offset = (page - 1) * limit;
    
    const where = {};
    if (search) {
      where[Op.or] = [
        { email: { [Op.iLike]: `%${search}%` } },
        { fullName: { [Op.iLike]: `%${search}%` } }
      ];
    }
    if (role) where.role = role;
    if (status) where.accountStatus = status;

    const { count, rows } = await User.findAndCountAll({
      where,
      limit: parseInt(limit),
      offset,
      order: [['createdAt', 'DESC']],
      attributes: { exclude: ['password'] }
    });

    res.json({
      success: true,
      data: {
        users: rows,
        pagination: {
          total: count,
          page: parseInt(page),
          limit: parseInt(limit),
          pages: Math.ceil(count / limit)
        }
      }
    });
  } catch (error) {
    console.error('Admin users list error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch users' });
  }
});

router.get('/users/:id', async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id, {
      attributes: { exclude: ['password'] },
      include: [{
        model: Subscription,
        as: 'subscriptions'
      }]
    });

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    res.json({ success: true, data: user });
  } catch (error) {
    console.error('Admin user detail error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch user' });
  }
});

router.patch('/users/:id', async (req, res) => {
  try {
    const { role, accountStatus, isEmailVerified } = req.body;
    
    const user = await User.findByPk(req.params.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    await user.update({ role, accountStatus, isEmailVerified });
    
    res.json({ success: true, message: 'User updated', data: user });
  } catch (error) {
    console.error('Admin user update error:', error);
    res.status(500).json({ success: false, message: 'Failed to update user' });
  }
});

router.delete('/users/:id', async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    await user.destroy();
    res.json({ success: true, message: 'User deleted' });
  } catch (error) {
    console.error('Admin user delete error:', error);
    res.status(500).json({ success: false, message: 'Failed to delete user' });
  }
});

// ============================================
// SUBSCRIPTION MANAGEMENT
// ============================================
router.get('/subscriptions', async (req, res) => {
  try {
    const { page = 1, limit = 20, status, plan } = req.query;
    const offset = (page - 1) * limit;

    const where = {};
    if (status) where.status = status;
    if (plan) where.plan = plan;

    const { count, rows } = await Subscription.findAndCountAll({
      where,
      include: [{
        model: User,
        as: 'user',
        attributes: ['id', 'email', 'fullName']
      }],
      limit: parseInt(limit),
      offset,
      order: [['createdAt', 'DESC']]
    });

    res.json({
      success: true,
      data: {
        subscriptions: rows,
        pagination: {
          total: count,
          page: parseInt(page),
          limit: parseInt(limit),
          pages: Math.ceil(count / limit)
        }
      }
    });
  } catch (error) {
    console.error('Admin subscriptions error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch subscriptions' });
  }
});

router.patch('/subscriptions/:id', async (req, res) => {
  try {
    const { status, endDate, plan } = req.body;
    
    const subscription = await Subscription.findByPk(req.params.id, {
      include: [{ model: User, as: 'user' }]
    });
    
    if (!subscription) {
      return res.status(404).json({ success: false, message: 'Subscription not found' });
    }

    await subscription.update({ status, endDate, plan });
    
    // Update user role based on subscription
    if (subscription.user) {
      const isActive = status === 'active';
      await subscription.user.update({
        role: isActive ? 'premium' : 'user',
        premiumExpiresAt: isActive ? endDate : null
      });
    }

    res.json({ success: true, message: 'Subscription updated', data: subscription });
  } catch (error) {
    console.error('Admin subscription update error:', error);
    res.status(500).json({ success: false, message: 'Failed to update subscription' });
  }
});

// Grant premium access to user
router.post('/users/:id/grant-premium', async (req, res) => {
  try {
    const { plan = 'lifetime', durationDays } = req.body;
    
    const user = await User.findByPk(req.params.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    const now = new Date();
    const endDate = durationDays ? new Date(now.getTime() + durationDays * 24 * 60 * 60 * 1000) : null;

    const subscription = await Subscription.create({
      userId: user.id,
      plan,
      status: 'active',
      startDate: now,
      endDate,
      price: 0,
      paymentMethod: 'free'
    });

    await user.update({
      role: 'premium',
      premiumExpiresAt: endDate
    });

    res.json({ success: true, message: 'Premium access granted', data: subscription });
  } catch (error) {
    console.error('Grant premium error:', error);
    res.status(500).json({ success: false, message: 'Failed to grant premium' });
  }
});

// ============================================
// SYSTEM SETTINGS
// ============================================
router.get('/settings', async (req, res) => {
  try {
    const settings = await SystemSetting.findAll({
      order: [['category', 'ASC'], ['key', 'ASC']]
    });

    // Group by category
    const grouped = {};
    settings.forEach(s => {
      if (!grouped[s.category]) grouped[s.category] = {};
      grouped[s.category][s.key] = {
        value: s.isEncrypted ? '••••••••' : s.value,
        description: s.description,
        isEncrypted: s.isEncrypted
      };
    });

    res.json({ success: true, data: grouped });
  } catch (error) {
    console.error('Admin settings error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch settings' });
  }
});

router.put('/settings', async (req, res) => {
  try {
    const updates = req.body;
    
    for (const [key, value] of Object.entries(updates)) {
      await SystemSetting.upsert({
        key,
        value: String(value),
        updatedBy: req.user.id
      });
    }

    res.json({ success: true, message: 'Settings updated' });
  } catch (error) {
    console.error('Admin settings update error:', error);
    res.status(500).json({ success: false, message: 'Failed to update settings' });
  }
});

// Initialize default settings
router.post('/settings/initialize', async (req, res) => {
  try {
    const defaults = SystemSetting.getDefaultSettings();
    
    for (const [key, config] of Object.entries(defaults)) {
      const existing = await SystemSetting.findOne({ where: { key } });
      if (!existing) {
        await SystemSetting.create({
          key,
          value: config.value,
          category: config.category,
          description: config.description,
          isEncrypted: config.isEncrypted || false
        });
      }
    }

    res.json({ success: true, message: 'Default settings initialized' });
  } catch (error) {
    console.error('Initialize settings error:', error);
    res.status(500).json({ success: false, message: 'Failed to initialize settings' });
  }
});

// ============================================
// PAYMENT CONFIGURATION
// ============================================
router.get('/payment-config', async (req, res) => {
  try {
    const keys = [
      'payment.stripe.enabled',
      'payment.stripe.publishableKey',
      'payment.applePay.enabled',
      'payment.applePay.merchantId',
      'payment.googlePay.enabled',
      'payment.googlePay.merchantId'
    ];

    const settings = await SystemSetting.findAll({
      where: { key: keys }
    });

    const config = {};
    settings.forEach(s => {
      config[s.key] = s.value;
    });

    res.json({ success: true, data: config });
  } catch (error) {
    console.error('Payment config error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch payment config' });
  }
});

router.put('/payment-config', async (req, res) => {
  try {
    const updates = req.body;
    
    for (const [key, value] of Object.entries(updates)) {
      await SystemSetting.upsert({
        key,
        value: String(value),
        category: 'payment',
        updatedBy: req.user.id
      });
    }

    res.json({ success: true, message: 'Payment configuration updated' });
  } catch (error) {
    console.error('Payment config update error:', error);
    res.status(500).json({ success: false, message: 'Failed to update payment config' });
  }
});

// ============================================
// OAUTH CONFIGURATION
// ============================================
router.get('/oauth-config', async (req, res) => {
  try {
    const keys = [
      'oauth.google.enabled',
      'oauth.google.clientId',
      'oauth.apple.enabled',
      'oauth.apple.clientId',
      'oauth.apple.teamId',
      'oauth.apple.keyId'
    ];

    const settings = await SystemSetting.findAll({
      where: { key: keys }
    });

    const config = {};
    settings.forEach(s => {
      // Don't expose secrets in response
      if (s.key.includes('Secret') || s.key.includes('PrivateKey')) {
        config[s.key] = s.value ? '••••••••' : '';
      } else {
        config[s.key] = s.value;
      }
    });

    res.json({ success: true, data: config });
  } catch (error) {
    console.error('OAuth config error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch OAuth config' });
  }
});

router.put('/oauth-config', async (req, res) => {
  try {
    const updates = req.body;
    
    for (const [key, value] of Object.entries(updates)) {
      // Only update secret if it's not masked
      if (value && value !== '••••••••') {
        await SystemSetting.upsert({
          key,
          value: String(value),
          category: 'oauth',
          isEncrypted: key.includes('Secret') || key.includes('PrivateKey'),
          updatedBy: req.user.id
        });
      }
    }

    res.json({ success: true, message: 'OAuth configuration updated' });
  } catch (error) {
    console.error('OAuth config update error:', error);
    res.status(500).json({ success: false, message: 'Failed to update OAuth config' });
  }
});

module.exports = router;
