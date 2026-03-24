/**
 * Analytics Routes
 * User activity tracking and analytics
 */

const express = require('express');
const router = express.Router();
const { Op } = require('sequelize');
const { UserActivity } = require('../models');
const { authenticate } = require('../middleware/auth');

// Track user activity
router.post('/track', authenticate, async (req, res) => {
  try {
    const { activityType, details, sessionId } = req.body;

    await UserActivity.create({
      userId: req.userId,
      activityType,
      details,
      sessionId,
      ipAddress: req.ip,
      userAgent: req.headers['user-agent'],
      deviceInfo: req.body.deviceInfo,
    });

    res.json({
      success: true,
      message: 'Activity tracked.',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to track activity.',
    });
  }
});

// Get user activity summary
router.get('/summary', authenticate, async (req, res) => {
  try {
    const { startDate, endDate } = req.query;

    const where = { userId: req.userId };
    if (startDate && endDate) {
      where.createdAt = {
        [Op.between]: [new Date(startDate), new Date(endDate)],
      };
    }

    const activities = await UserActivity.findAll({
      where,
      attributes: [
        'activityType',
        [UserActivity.sequelize.fn('COUNT', UserActivity.sequelize.col('id')), 'count'],
      ],
      group: ['activityType'],
      raw: true,
    });

    res.json({
      success: true,
      data: { activities },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch activity summary.',
    });
  }
});

module.exports = router;
