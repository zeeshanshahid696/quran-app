/**
 * Search Routes
 * Quranic search functionality
 */

const express = require('express');
const router = express.Router();
const { Op } = require('sequelize');
const { Ayah, Translation, Theme, ThemeAyah } = require('../models');
const { authenticate, optionalAuth } = require('../middleware/auth');

// Search ayahs
router.get('/', optionalAuth, async (req, res) => {
  try {
    const { 
      q, 
      type = 'all',
      translator = 'sahih_international',
      page = 1, 
      limit = 20 
    } = req.query;

    if (!q || q.length < 2) {
      return res.status(400).json({
        success: false,
        message: 'Search query must be at least 2 characters.',
      });
    }

    const startTime = Date.now();
    let results = [];
    let total = 0;

    // Search in Arabic text
    if (type === 'all' || type === 'text') {
      const arabicResults = await Ayah.findAndCountAll({
        where: {
          isActive: true,
          [Op.or]: [
            { arabicText: { [Op.iLike]: `%${q}%` } },
            { arabicTextSimple: { [Op.iLike]: `%${q}%` } },
          ],
        },
        limit: parseInt(limit),
        offset: (page - 1) * limit,
      });

      results = [...results, ...arabicResults.rows.map(r => ({ ...r.toJSON(), matchType: 'arabic' }))];
      total += arabicResults.count;
    }

    // Search in translations
    if (type === 'all' || type === 'translation') {
      const translationResults = await Translation.findAndCountAll({
        where: {
          isActive: true,
          translatorId: translator,
          text: { [Op.iLike]: `%${q}%` },
        },
        include: [{
          model: Ayah,
          where: { isActive: true },
        }],
        limit: parseInt(limit),
        offset: (page - 1) * limit,
      });

      results = [...results, ...translationResults.rows.map(r => ({ 
        ...r.Ayah.toJSON(), 
        translation: r.text,
        matchType: 'translation' 
      }))];
      total += translationResults.count;
    }

    // Search themes
    if (type === 'all' || type === 'theme') {
      const themes = await Theme.findAll({
        where: {
          isActive: true,
          [Op.or]: [
            { title: { [Op.iLike]: `%${q}%` } },
            { description: { [Op.iLike]: `%${q}%` } },
            { keywords: { [Op.contains]: [q.toLowerCase()] } },
          ],
        },
      });

      if (themes.length > 0) {
        const themeIds = themes.map(t => t.id);
        const themeAyahs = await ThemeAyah.findAll({
          where: {
            themeId: themeIds,
          },
          include: [{
            model: Ayah,
            where: { isActive: true },
          }],
        });

        results = [...results, ...themeAyahs.map(ta => ({
          ...ta.Ayah.toJSON(),
          theme: themes.find(t => t.id === ta.themeId),
          matchType: 'theme',
        }))];
      }
    }

    const searchDuration = Date.now() - startTime;

    // Log search (if user is authenticated)
    if (req.userId) {
      const { SearchLog } = require('../models');
      await SearchLog.create({
        userId: req.userId,
        query: q,
        type,
        resultsCount: total,
        searchDuration,
        ipAddress: req.ip,
        userAgent: req.headers['user-agent'],
      });
    }

    res.json({
      success: true,
      data: {
        results,
        total,
        page: parseInt(page),
        totalPages: Math.ceil(total / limit),
        searchDuration,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Search failed.',
      error: error.message,
    });
  }
});

// Advanced search with filters
router.get('/advanced', async (req, res) => {
  try {
    const {
      q,
      surah,
      juz,
      revelationType,
      hasSajda,
      page = 1,
      limit = 20,
    } = req.query;

    const where = { isActive: true };

    if (q) {
      where[Op.or] = [
        { arabicText: { [Op.iLike]: `%${q}%` } },
        { verseKey: { [Op.iLike]: `%${q}%` } },
      ];
    }

    if (surah) where.surahId = surah;
    if (juz) where.juz = juz;
    if (hasSajda === 'true') where.hasSajda = true;

    const ayahs = await Ayah.findAndCountAll({
      where,
      order: [['numberInQuran', 'ASC']],
      limit: parseInt(limit),
      offset: (page - 1) * limit,
    });

    res.json({
      success: true,
      data: {
        results: ayahs.rows,
        total: ayahs.count,
        page: parseInt(page),
        totalPages: Math.ceil(ayahs.count / limit),
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Advanced search failed.',
    });
  }
});

module.exports = router;
