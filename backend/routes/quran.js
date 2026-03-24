/**
 * Quran Routes
 * Endpoints for Quran text, surahs, and ayahs
 */

const express = require('express');
const router = express.Router();
const { Op } = require('sequelize');
const { Surah, Ayah, Translation, Tafsir, WordAnalysis } = require('../models');
const { authenticate, optionalAuth } = require('../middleware/auth');

// Get all surahs
router.get('/surahs', async (req, res) => {
  try {
    const { revelationType, page = 1, limit = 114 } = req.query;
    
    const where = { isActive: true };
    if (revelationType) {
      where.revelationType = revelationType;
    }

    const surahs = await Surah.findAll({
      where,
      order: [['number', 'ASC']],
      offset: (page - 1) * limit,
      limit: parseInt(limit),
    });

    res.json({
      success: true,
      data: { surahs },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch surahs.',
      error: error.message,
    });
  }
});

// Get single surah with ayahs
router.get('/surahs/:number', async (req, res) => {
  try {
    const { number } = req.params;
    const { 
      translations = '', 
      includeTafsir = false,
      tafsirSource = 'ibn_kathir',
      includeWords = false,
    } = req.query;

    const surah = await Surah.findOne({
      where: { number, isActive: true },
    });

    if (!surah) {
      return res.status(404).json({
        success: false,
        message: 'Surah not found.',
      });
    }

    // Build ayah query
    const ayahInclude = [];
    
    if (translations) {
      const translationIds = translations.split(',');
      ayahInclude.push({
        model: Translation,
        where: {
          translatorId: translationIds,
          isActive: true,
        },
        required: false,
      });
    }

    if (includeTafsir === 'true') {
      ayahInclude.push({
        model: Tafsir,
        where: {
          sourceId: tafsirSource,
          isActive: true,
        },
        required: false,
      });
    }

    if (includeWords === 'true') {
      ayahInclude.push({
        model: WordAnalysis,
        where: { isActive: true },
        required: false,
      });
    }

    const ayahs = await Ayah.findAll({
      where: { surahId: surah.id, isActive: true },
      include: ayahInclude,
      order: [['number', 'ASC']],
    });

    res.json({
      success: true,
      data: {
        surah,
        ayahs,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch surah.',
      error: error.message,
    });
  }
});

// Get specific ayah
router.get('/ayahs/:verseKey', async (req, res) => {
  try {
    const { verseKey } = req.params;
    const { 
      translations = '', 
      includeTafsir = false,
      tafsirSource = 'ibn_kathir',
      includeWords = false,
    } = req.query;

    const include = [];
    
    if (translations) {
      const translationIds = translations.split(',');
      include.push({
        model: Translation,
        where: {
          translatorId: translationIds,
          isActive: true,
        },
        required: false,
      });
    }

    if (includeTafsir === 'true') {
      include.push({
        model: Tafsir,
        where: {
          sourceId: tafsirSource,
          isActive: true,
        },
        required: false,
      });
    }

    if (includeWords === 'true') {
      include.push({
        model: WordAnalysis,
        where: { isActive: true },
        required: false,
      });
    }

    const ayah = await Ayah.findOne({
      where: { verseKey, isActive: true },
      include,
    });

    if (!ayah) {
      return res.status(404).json({
        success: false,
        message: 'Ayah not found.',
      });
    }

    res.json({
      success: true,
      data: { ayah },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch ayah.',
      error: error.message,
    });
  }
});

// Get ayahs by page (Mushaf page)
router.get('/pages/:pageNumber', async (req, res) => {
  try {
    const { pageNumber } = req.params;
    const { translations = '' } = req.query;

    const include = [];
    
    if (translations) {
      const translationIds = translations.split(',');
      include.push({
        model: Translation,
        where: {
          translatorId: translationIds,
          isActive: true,
        },
        required: false,
      });
    }

    const ayahs = await Ayah.findAll({
      where: { page: pageNumber, isActive: true },
      include,
      order: [['numberInQuran', 'ASC']],
    });

    res.json({
      success: true,
      data: {
        page: parseInt(pageNumber),
        ayahs,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch page.',
      error: error.message,
    });
  }
});

// Get ayahs by Juz
router.get('/juz/:juzNumber', async (req, res) => {
  try {
    const { juzNumber } = req.params;
    const { translations = '' } = req.query;

    const include = [];
    
    if (translations) {
      const translationIds = translations.split(',');
      include.push({
        model: Translation,
        where: {
          translatorId: translationIds,
          isActive: true,
        },
        required: false,
      });
    }

    const ayahs = await Ayah.findAll({
      where: { juz: juzNumber, isActive: true },
      include,
      order: [['numberInQuran', 'ASC']],
    });

    res.json({
      success: true,
      data: {
        juz: parseInt(juzNumber),
        ayahs,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch juz.',
      error: error.message,
    });
  }
});

// Get sajda verses
router.get('/sajda-verses', async (req, res) => {
  try {
    const { translations = '' } = req.query;

    const include = [];
    
    if (translations) {
      const translationIds = translations.split(',');
      include.push({
        model: Translation,
        where: {
          translatorId: translationIds,
          isActive: true,
        },
        required: false,
      });
    }

    const ayahs = await Ayah.findAll({
      where: { hasSajda: true, isActive: true },
      include,
      order: [['numberInQuran', 'ASC']],
    });

    res.json({
      success: true,
      data: { ayahs },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch sajda verses.',
      error: error.message,
    });
  }
});

// Get random ayah
router.get('/random', async (req, res) => {
  try {
    const { translations = '' } = req.query;

    const include = [];
    
    if (translations) {
      const translationIds = translations.split(',');
      include.push({
        model: Translation,
        where: {
          translatorId: translationIds,
          isActive: true,
        },
        required: false,
      });
    }

    const count = await Ayah.count({ where: { isActive: true } });
    const randomOffset = Math.floor(Math.random() * count);

    const ayah = await Ayah.findOne({
      where: { isActive: true },
      include,
      offset: randomOffset,
    });

    res.json({
      success: true,
      data: { ayah },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch random ayah.',
      error: error.message,
    });
  }
});

module.exports = router;
