/**
 * Subscription Routes
 * Handle subscription management, payments, and premium features
 */

const express = require('express');
const router = express.Router();
const { Op } = require('sequelize');
const sequelize = require('../config/database');
const User = require('../models/User');
const Subscription = require('../models/Subscription');
const SystemSetting = require('../models/SystemSetting');
const { authenticate } = require('../middleware/auth');

// Get subscription pricing from database
async function getDynamicPricing() {
  try {
    const settings = await SystemSetting.findAll({
      where: {
        key: {
          [Op.like]: 'subscription.%'
        }
      }
    });

    const settingsMap = {};
    settings.forEach(s => {
      settingsMap[s.key] = s.value;
    });

    const currency = settingsMap['subscription.currency'] || 'AED';
    
    return {
      monthly: {
        price: parseFloat(settingsMap['subscription.monthlyPrice']) || 9.99,
        currency,
        durationDays: 30,
        features: ['all_11_translations', 'unlimited_memorization', 'custom_fonts', 'all_11_reciters', 'ad_free'],
      },
      yearly: {
        price: parseFloat(settingsMap['subscription.yearlyPrice']) || 99.99,
        currency,
        durationDays: 365,
        features: ['all_11_translations', 'unlimited_memorization', 'custom_fonts', 'all_11_reciters', 'ad_free'],
        savings: 17,
      },
      lifetime: {
        price: parseFloat(settingsMap['subscription.lifetimePrice']) || 299.99,
        currency,
        durationDays: null,
        features: ['all_11_translations', 'unlimited_memorization', 'custom_fonts', 'all_11_reciters', 'ad_free', 'priority_support'],
      },
    };
  } catch (error) {
    console.error('Error fetching pricing:', error);
    // Return defaults if database fails
    return {
      monthly: { price: 9.99, currency: 'AED', durationDays: 30, features: ['all_11_translations', 'unlimited_memorization', 'custom_fonts', 'all_11_reciters', 'ad_free'] },
      yearly: { price: 99.99, currency: 'AED', durationDays: 365, features: ['all_11_translations', 'unlimited_memorization', 'custom_fonts', 'all_11_reciters', 'ad_free'], savings: 17 },
      lifetime: { price: 299.99, currency: 'AED', durationDays: null, features: ['all_11_translations', 'unlimited_memorization', 'custom_fonts', 'all_11_reciters', 'ad_free', 'priority_support'] },
    };
  }
}

// Get free limits from database
async function getDynamicFreeLimits() {
  try {
    const settings = await SystemSetting.findAll({
      where: {
        key: {
          [Op.like]: 'limits.%'
        }
      }
    });

    const settingsMap = {};
    settings.forEach(s => {
      settingsMap[s.key] = s.value;
    });

    return {
      maxTranslations: parseInt(settingsMap['limits.freeTranslations']) || 3,
      maxMemorizationItems: parseInt(settingsMap['limits.freeMemorization']) || 10,
      maxReciters: parseInt(settingsMap['limits.freeReciters']) || 3,
      customFonts: false,
      adFree: false,
    };
  } catch (error) {
    console.error('Error fetching limits:', error);
    return {
      maxTranslations: 3,
      maxMemorizationItems: 10,
      maxReciters: 3,
      customFonts: false,
      adFree: false,
    };
  }
}

// Get subscription pricing
router.get('/pricing', async (req, res) => {
  try {
    const [plans, freeLimits] = await Promise.all([
      getDynamicPricing(),
      getDynamicFreeLimits()
    ]);

    res.json({
      success: true,
      data: {
        plans,
        freeLimits,
      },
    });
  } catch (error) {
    console.error('Pricing error:', error);
    res.json({
      success: true,
      data: {
        plans: await getDynamicPricing(),
        freeLimits: await getDynamicFreeLimits(),
      },
    });
  }
});

// Get current user's subscription status
router.get('/status', async (req, res) => {
  try {
    // If no auth header, return free user status
    const authHeader = req.headers.authorization;
    if (!authHeader) {
      return res.json({
        success: true,
        data: {
          isPremium: false,
          subscription: null,
          limits: await getDynamicFreeLimits(),
          premiumExpiresAt: null,
        },
      });
    }

    // Verify token and get user
    const jwt = require('jsonwebtoken');
    const JWT_SECRET = process.env.JWT_SECRET || 'quran-app-secret-key-2024';
    
    let decoded;
    try {
      const token = authHeader.replace('Bearer ', '');
      decoded = jwt.verify(token, JWT_SECRET);
    } catch (e) {
      // Invalid token - return free user
      return res.json({
        success: true,
        data: {
          isPremium: false,
          subscription: null,
          limits: await getDynamicFreeLimits(),
          premiumExpiresAt: null,
        },
      });
    }

    const user = await User.findByPk(decoded.id);
    
    if (!user) {
      return res.json({
        success: true,
        data: {
          isPremium: false,
          subscription: null,
          limits: await getDynamicFreeLimits(),
          premiumExpiresAt: null,
        },
      });
    }

    const subscription = await Subscription.findOne({
      where: {
        userId: user.id,
        status: 'active',
        [Op.or]: [
          { endDate: { [Op.gt]: new Date() } },
          { endDate: null }
        ]
      },
    });

    const isPremium = !!subscription || user.role === 'admin';
    const limits = isPremium ? {
      maxTranslations: 999,
      maxMemorizationItems: 999,
      maxReciters: 999,
      customFonts: true,
      adFree: true,
    } : await getDynamicFreeLimits();

    res.json({
      success: true,
      data: {
        isPremium,
        subscription: subscription || null,
        limits,
        premiumExpiresAt: subscription?.endDate || null,
      },
    });
  } catch (error) {
    console.error('Subscription status error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch subscription status',
    });
  }
});

// Create subscription (after payment)
router.post('/create', authenticate, async (req, res) => {
  try {
    const { plan, paymentMethod, paymentId } = req.body;
    const userId = req.user.id;

    const pricing = await getDynamicPricing();
    const planDetails = pricing[plan];
    
    if (!planDetails) {
      return res.status(400).json({
        success: false,
        message: 'Invalid plan selected',
      });
    }

    const endDate = planDetails.durationDays
      ? new Date(Date.now() + planDetails.durationDays * 24 * 60 * 60 * 1000)
      : null;

    const subscription = await Subscription.create({
      userId,
      plan,
      status: 'active',
      startDate: new Date(),
      endDate,
      price: planDetails.price,
      currency: planDetails.currency,
      paymentMethod,
      paymentId,
    });

    res.json({
      success: true,
      message: 'Subscription created successfully',
      data: { subscription },
    });
  } catch (error) {
    console.error('Subscription create error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create subscription',
    });
  }
});

// Cancel subscription
router.post('/cancel', authenticate, async (req, res) => {
  try {
    const userId = req.user.id;

    const subscription = await Subscription.findOne({
      where: { userId, status: 'active' },
    });

    if (!subscription) {
      return res.status(404).json({
        success: false,
        message: 'No active subscription found',
      });
    }

    subscription.status = 'cancelled';
    await subscription.save();

    res.json({
      success: true,
      message: 'Subscription cancelled successfully',
    });
  } catch (error) {
    console.error('Subscription cancel error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to cancel subscription',
    });
  }
});

// Get subscription history
router.get('/history', authenticate, async (req, res) => {
  try {
    const subscriptions = await Subscription.findAll({
      where: { userId: req.user.id },
      order: [['createdAt', 'DESC']],
    });

    res.json({
      success: true,
      data: { subscriptions },
    });
  } catch (error) {
    console.error('Subscription history error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch subscription history',
    });
  }
});

module.exports = router;
