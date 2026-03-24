/**
 * User Routes
 * User profile and settings management
 */

const express = require('express');
const router = express.Router();
const { User, UserSetting, Bookmark, MemorizationStatus, ReadingProgress, ReadingGoal } = require('../models');
const { authenticate } = require('../middleware/auth');
const { updateUserValidation } = require('../middleware/validation');

// Get user profile
router.get('/profile', authenticate, async (req, res) => {
  try {
    const user = await User.findByPk(req.userId, {
      include: [{
        model: UserSetting,
      }],
    });

    res.json({
      success: true,
      data: { user },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch profile.',
    });
  }
});

// Update user profile
router.patch('/profile', authenticate, updateUserValidation, async (req, res) => {
  try {
    const { fullName, phoneNumber, preferredLanguage, timezone, country, city } = req.body;

    const user = await User.findByPk(req.userId);
    
    if (fullName !== undefined) user.fullName = fullName;
    if (phoneNumber !== undefined) user.phoneNumber = phoneNumber;
    if (preferredLanguage !== undefined) user.preferredLanguage = preferredLanguage;
    if (timezone !== undefined) user.timezone = timezone;
    if (country !== undefined) user.country = country;
    if (city !== undefined) user.city = city;

    await user.save();

    res.json({
      success: true,
      message: 'Profile updated successfully.',
      data: { user },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to update profile.',
    });
  }
});

// Get user settings
router.get('/settings', authenticate, async (req, res) => {
  try {
    let settings = await UserSetting.findOne({
      where: { userId: req.userId },
    });

    if (!settings) {
      settings = await UserSetting.create({ userId: req.userId });
    }

    res.json({
      success: true,
      data: { settings },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch settings.',
    });
  }
});

// Update user settings
router.patch('/settings', authenticate, async (req, res) => {
  try {
    const updates = req.body;

    let settings = await UserSetting.findOne({
      where: { userId: req.userId },
    });

    if (!settings) {
      settings = await UserSetting.create({ userId: req.userId });
    }

    // Update allowed fields
    const allowedFields = [
      'theme', 'arabicFont', 'arabicFontSize', 'translationFontSize',
      'showTranslation', 'showTransliteration', 'defaultReciter', 'audioQuality',
      'autoPlayNext', 'playbackSpeed', 'prayerNotifications', 'prayerNotificationTime',
      'readingReminders', 'readingReminderTime', 'memorizationReminders',
      'defaultTranslation', 'wordByWordEnabled', 'tafsirSource', 'syncBookmarks',
      'syncNotes', 'encryptNotes', 'analyticsOptIn', 'locationLatitude',
      'locationLongitude', 'calculationMethod', 'offlineMode', 'downloadQuality',
      'autoDownload', 'customSettings'
    ];

    allowedFields.forEach(field => {
      if (updates[field] !== undefined) {
        settings[field] = updates[field];
      }
    });

    await settings.save();

    res.json({
      success: true,
      message: 'Settings updated successfully.',
      data: { settings },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to update settings.',
    });
  }
});

// Get user statistics
router.get('/stats', authenticate, async (req, res) => {
  try {
    const bookmarkCount = await Bookmark.count({
      where: { userId: req.userId },
    });

    const memorizedCount = await MemorizationStatus.count({
      where: { userId: req.userId, level: 'memorized' },
    });

    const learningCount = await MemorizationStatus.count({
      where: { userId: req.userId, level: 'learning' },
    });

    const readingProgress = await ReadingProgress.findAll({
      where: { userId: req.userId },
      order: [['date', 'DESC']],
      limit: 30,
    });

    const totalVersesRead = readingProgress.reduce((sum, day) => sum + day.versesRead, 0);
    const totalPagesRead = readingProgress.reduce((sum, day) => sum + day.pagesRead, 0);
    const totalMinutesRead = readingProgress.reduce((sum, day) => sum + day.minutesRead, 0);

    res.json({
      success: true,
      data: {
        bookmarks: bookmarkCount,
        memorization: {
          memorized: memorizedCount,
          learning: learningCount,
        },
        reading: {
          totalVersesRead,
          totalPagesRead,
          totalMinutesRead,
          last30Days: readingProgress,
        },
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch statistics.',
    });
  }
});

// Update device token (for push notifications)
router.post('/device-token', authenticate, async (req, res) => {
  try {
    const { token, platform } = req.body;

    const user = await User.findByPk(req.userId);
    
    // Add token if not exists
    const existingTokens = user.deviceTokens || [];
    if (!existingTokens.find(t => t.token === token)) {
      existingTokens.push({
        token,
        platform,
        addedAt: new Date(),
      });
      user.deviceTokens = existingTokens;
      await user.save();
    }

    res.json({
      success: true,
      message: 'Device token registered.',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to register device token.',
    });
  }
});

// Delete account
router.delete('/account', authenticate, async (req, res) => {
  try {
    const user = await User.findByPk(req.userId);
    
    // Soft delete (paranoid mode)
    await user.destroy();

    res.json({
      success: true,
      message: 'Account deleted successfully.',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to delete account.',
    });
  }
});

module.exports = router;
