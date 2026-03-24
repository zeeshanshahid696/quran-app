/**
 * Notification Routes
 * Push notification management
 */

const express = require('express');
const router = express.Router();
const { Op } = require('sequelize');
const { Notification } = require('../models');
const { authenticate, requireAdmin } = require('../middleware/auth');

// Get user notifications
router.get('/', authenticate, async (req, res) => {
  try {
    const { isRead, page = 1, limit = 20 } = req.query;

    const where = { 
      [Op.or]: [
        { userId: req.userId },
        { isBroadcast: true },
      ],
    };
    
    if (isRead !== undefined) where.isRead = isRead === 'true';

    const notifications = await Notification.findAndCountAll({
      where,
      order: [['createdAt', 'DESC']],
      offset: (page - 1) * limit,
      limit: parseInt(limit),
    });

    // Count unread
    const unreadCount = await Notification.count({
      where: {
        [Op.or]: [
          { userId: req.userId },
          { isBroadcast: true },
        ],
        isRead: false,
      },
    });

    res.json({
      success: true,
      data: {
        notifications: notifications.rows,
        total: notifications.count,
        unreadCount,
        page: parseInt(page),
        totalPages: Math.ceil(notifications.count / limit),
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch notifications.',
    });
  }
});

// Mark notification as read
router.patch('/:id/read', authenticate, async (req, res) => {
  try {
    const notification = await Notification.findOne({
      where: {
        id: req.params.id,
        [Op.or]: [
          { userId: req.userId },
          { isBroadcast: true },
        ],
      },
    });

    if (!notification) {
      return res.status(404).json({
        success: false,
        message: 'Notification not found.',
      });
    }

    notification.isRead = true;
    notification.readAt = new Date();
    await notification.save();

    res.json({
      success: true,
      message: 'Notification marked as read.',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to update notification.',
    });
  }
});

// Mark all as read
router.post('/mark-all-read', authenticate, async (req, res) => {
  try {
    await Notification.update(
      { isRead: true, readAt: new Date() },
      {
        where: {
          [Op.or]: [
            { userId: req.userId },
            { isBroadcast: true },
          ],
          isRead: false,
        },
      }
    );

    res.json({
      success: true,
      message: 'All notifications marked as read.',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to update notifications.',
    });
  }
});

// Create notification (admin)
router.post('/', authenticate, requireAdmin, async (req, res) => {
  try {
    const {
      title,
      body,
      type,
      data,
      targetAudience,
      scheduledAt,
    } = req.body;

    const notification = await Notification.create({
      title,
      body,
      type,
      data,
      targetAudience,
      scheduledAt,
      isBroadcast: true,
    });

    // TODO: Send push notification via Firebase

    res.status(201).json({
      success: true,
      message: 'Notification created successfully.',
      data: { notification },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to create notification.',
    });
  }
});

module.exports = router;
