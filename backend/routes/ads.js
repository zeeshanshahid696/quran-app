/**
 * Ad Routes
 * Advertisement configuration and management
 */

const express = require('express');
const router = express.Router();
const { Op } = require('sequelize');
const { AdConfig } = require('../models');
const { authenticate, requireAdmin } = require('../middleware/auth');

// Get active ads for mobile app
router.get('/active', async (req, res) => {
  try {
    const { platform = 'android', screen = '' } = req.query;

    const where = {
      isActive: true,
      [Op.or]: [
        { platform: 'both' },
        { platform },
      ],
    };

    if (screen) {
      where.showOnScreens = {
        [Op.contains]: [screen],
      };
    }

    const ads = await AdConfig.findAll({
      where,
      order: [['priority', 'DESC']],
    });

    res.json({
      success: true,
      data: { ads },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch ads.',
    });
  }
});

// Get all ads (admin)
router.get('/', authenticate, requireAdmin, async (req, res) => {
  try {
    const { page = 1, limit = 50, isActive } = req.query;

    const where = {};
    if (isActive !== undefined) where.isActive = isActive === 'true';

    const ads = await AdConfig.findAndCountAll({
      where,
      order: [['createdAt', 'DESC']],
      offset: (page - 1) * limit,
      limit: parseInt(limit),
    });

    res.json({
      success: true,
      data: {
        ads: ads.rows,
        total: ads.count,
        page: parseInt(page),
        totalPages: Math.ceil(ads.count / limit),
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch ads.',
    });
  }
});

// Create ad config (admin)
router.post('/', authenticate, requireAdmin, async (req, res) => {
  try {
    const {
      name,
      adUnitId,
      platform,
      adType,
      frequency,
      showToPremium,
      showOnScreens,
      priority,
      startDate,
      endDate,
    } = req.body;

    const ad = await AdConfig.create({
      name,
      adUnitId,
      platform,
      adType,
      frequency,
      showToPremium,
      showOnScreens,
      priority,
      startDate,
      endDate,
    });

    res.status(201).json({
      success: true,
      message: 'Ad configuration created successfully.',
      data: { ad },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to create ad configuration.',
    });
  }
});

// Update ad config (admin)
router.patch('/:id', authenticate, requireAdmin, async (req, res) => {
  try {
    const ad = await AdConfig.findByPk(req.params.id);
    if (!ad) {
      return res.status(404).json({
        success: false,
        message: 'Ad configuration not found.',
      });
    }

    const updates = req.body;
    const allowedFields = [
      'name', 'adUnitId', 'platform', 'adType', 'frequency',
      'showToPremium', 'showOnScreens', 'priority', 'isActive',
      'startDate', 'endDate',
    ];

    allowedFields.forEach(field => {
      if (updates[field] !== undefined) {
        ad[field] = updates[field];
      }
    });

    await ad.save();

    res.json({
      success: true,
      message: 'Ad configuration updated successfully.',
      data: { ad },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to update ad configuration.',
    });
  }
});

// Delete ad config (admin)
router.delete('/:id', authenticate, requireAdmin, async (req, res) => {
  try {
    const ad = await AdConfig.findByPk(req.params.id);
    if (!ad) {
      return res.status(404).json({
        success: false,
        message: 'Ad configuration not found.',
      });
    }

    await ad.destroy();

    res.json({
      success: true,
      message: 'Ad configuration deleted successfully.',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to delete ad configuration.',
    });
  }
});

// Track ad impression
router.post('/impression/:id', async (req, res) => {
  try {
    const ad = await AdConfig.findByPk(req.params.id);
    if (ad) {
      ad.impressionCount += 1;
      await ad.save();
    }

    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ success: false });
  }
});

// Track ad click
router.post('/click/:id', async (req, res) => {
  try {
    const ad = await AdConfig.findByPk(req.params.id);
    if (ad) {
      ad.clickCount += 1;
      await ad.save();
    }

    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ success: false });
  }
});

module.exports = router;
