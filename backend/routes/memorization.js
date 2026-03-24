/**
 * Memorization Routes
 * Hifz tracking and spaced repetition
 */

const express = require('express');
const router = express.Router();
const { Op } = require('sequelize');
const { MemorizationStatus } = require('../models');
const { authenticate } = require('../middleware/auth');

// Get memorization progress
router.get('/', authenticate, async (req, res) => {
  try {
    const { level, page = 1, limit = 50 } = req.query;

    const where = { userId: req.userId };
    if (level) where.level = level;

    const progress = await MemorizationStatus.findAndCountAll({
      where,
      order: [['nextReviewDate', 'ASC']],
      offset: (page - 1) * limit,
      limit: parseInt(limit),
    });

    // Calculate statistics
    const stats = await MemorizationStatus.findAll({
      where: { userId: req.userId },
      attributes: [
        'level',
        [MemorizationStatus.sequelize.fn('COUNT', MemorizationStatus.sequelize.col('id')), 'count'],
      ],
      group: ['level'],
      raw: true,
    });

    const formattedStats = {
      notStarted: 0,
      learning: 0,
      reviewing: 0,
      memorized: 0,
      mastered: 0,
    };

    stats.forEach(s => {
      formattedStats[s.level] = parseInt(s.count);
    });

    res.json({
      success: true,
      data: {
        progress: progress.rows,
        total: progress.count,
        stats: formattedStats,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch memorization progress.',
    });
  }
});

// Get daily review queue
router.get('/review-queue', authenticate, async (req, res) => {
  try {
    const { limit = 20 } = req.query;
    const today = new Date();

    const queue = await MemorizationStatus.findAll({
      where: {
        userId: req.userId,
        nextReviewDate: { [Op.lte]: today },
        level: { [Op.in]: ['learning', 'reviewing', 'memorized'] },
      },
      order: [['nextReviewDate', 'ASC']],
      limit: parseInt(limit),
    });

    res.json({
      success: true,
      data: { queue },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch review queue.',
    });
  }
});

// Update memorization status
router.post('/:verseKey', authenticate, async (req, res) => {
  try {
    const { verseKey } = req.params;
    const { 
      level, 
      difficultyRating, 
      testResult 
    } = req.body;

    let status = await MemorizationStatus.findOne({
      where: { userId: req.userId, verseKey },
    });

    if (!status) {
      const [surah, ayah] = verseKey.split(':');
      status = await MemorizationStatus.create({
        userId: req.userId,
        verseKey,
        surahNumber: parseInt(surah),
        ayahNumber: parseInt(ayah),
        level: 'notStarted',
      });
    }

    // Update level
    if (level) {
      status.level = level;
      
      if (level === 'learning' && !status.startedAt) {
        status.startedAt = new Date();
      }
      
      if (level === 'memorized' && !status.memorizedAt) {
        status.memorizedAt = new Date();
      }
    }

    // Update difficulty rating
    if (difficultyRating !== undefined) {
      status.difficultyRating = difficultyRating;
    }

    // Update review tracking
    if (testResult !== undefined) {
      status.reviewCount += 1;
      status.lastReviewed = new Date();
      status.lastTestedAt = new Date();

      // Simple SRS calculation
      if (testResult === 'correct') {
        status.consecutiveCorrect += 1;
        status.interval = Math.ceil(status.interval * (status.easeFactor || 2.5));
      } else {
        status.consecutiveCorrect = 0;
        status.lapses += 1;
        status.interval = 1;
      }

      // Calculate next review date
      const nextReview = new Date();
      nextReview.setDate(nextReview.getDate() + status.interval);
      status.nextReviewDate = nextReview;
    }

    await status.save();

    res.json({
      success: true,
      message: 'Memorization status updated.',
      data: { status },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to update memorization status.',
    });
  }
});

// Get surah memorization progress
router.get('/surah/:surahNumber', authenticate, async (req, res) => {
  try {
    const { surahNumber } = req.params;

    const progress = await MemorizationStatus.findAll({
      where: {
        userId: req.userId,
        surahNumber,
      },
      order: [['ayahNumber', 'ASC']],
    });

    res.json({
      success: true,
      data: { progress },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch surah progress.',
    });
  }
});

module.exports = router;
