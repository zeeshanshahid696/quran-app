/**
 * Tafsir Routes
 * Quranic commentary/exegesis endpoints
 */

const express = require('express');
const router = express.Router();
const { Tafsir } = require('../models');

// Get available tafsir sources
router.get('/sources', async (req, res) => {
  try {
    const sources = [
      {
        id: 'ibn_kathir',
        name: "Tafsir Ibn Kathir",
        author: "Hafiz Ibn Kathir",
        language: 'en',
        complexity: 'advanced',
        description: 'Comprehensive classical tafsir',
      },
      {
        id: 'jalalayn',
        name: "Tafsir al-Jalalayn",
        author: "Al-Mahalli & Al-Suyuti",
        language: 'en',
        complexity: 'beginner',
        description: 'Concise and easy to understand',
      },
      {
        id: 'maariful_quran',
        name: "Maariful Quran",
        author: "Mufti Shafi Usmani",
        language: 'en',
        complexity: 'intermediate',
        description: 'Comprehensive modern tafsir',
        isPremium: true,
      },
      {
        id: 'muyassar',
        name: "Al-Tafsir al-Muyassar",
        author: "Saudi Ministry",
        language: 'en',
        complexity: 'beginner',
        description: 'Simplified tafsir for beginners',
      },
    ];

    res.json({
      success: true,
      data: { sources },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch tafsir sources.',
    });
  }
});

// Get tafsir for specific ayah
router.get('/ayah/:verseKey', async (req, res) => {
  try {
    const { verseKey } = req.params;
    const { source = 'ibn_kathir' } = req.query;

    const tafsir = await Tafsir.findOne({
      where: { verseKey, sourceId: source, isActive: true },
    });

    if (!tafsir) {
      return res.status(404).json({
        success: false,
        message: 'Tafsir not found for this verse.',
      });
    }

    res.json({
      success: true,
      data: { tafsir },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch tafsir.',
    });
  }
});

module.exports = router;
