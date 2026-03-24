/**
 * Audio Routes
 * Quran recitation endpoints
 */

const express = require('express');
const router = express.Router();
const { Reciter, AudioFile } = require('../models');

// Get all reciters
router.get('/reciters', async (req, res) => {
  try {
    const { riwayah, style, isPremium } = req.query;

    const where = { isActive: true };
    if (riwayah) where.riwayah = riwayah;
    if (style) where.style = style;
    if (isPremium !== undefined) where.isPremium = isPremium === 'true';

    const reciters = await Reciter.findAll({
      where,
      order: [['name', 'ASC']],
    });

    res.json({
      success: true,
      data: { reciters },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch reciters.',
    });
  }
});

// Get audio for specific ayah
router.get('/ayah/:verseKey', async (req, res) => {
  try {
    const { verseKey } = req.params;
    const { reciter = 'alafasy' } = req.query;

    const reciterData = await Reciter.findOne({
      where: { reciterId: reciter, isActive: true },
    });

    if (!reciterData) {
      return res.status(404).json({
        success: false,
        message: 'Reciter not found.',
      });
    }

    const audio = await AudioFile.findOne({
      where: {
        verseKey,
        reciterId: reciterData.id,
        isActive: true,
      },
    });

    if (!audio) {
      return res.status(404).json({
        success: false,
        message: 'Audio not found for this verse.',
      });
    }

    res.json({
      success: true,
      data: { audio, reciter: reciterData },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch audio.',
    });
  }
});

// Get full surah audio URLs
router.get('/surah/:surahNumber', async (req, res) => {
  try {
    const { surahNumber } = req.params;
    const { reciter = 'alafasy' } = req.query;

    const reciterData = await Reciter.findOne({
      where: { reciterId: reciter, isActive: true },
    });

    if (!reciterData) {
      return res.status(404).json({
        success: false,
        message: 'Reciter not found.',
      });
    }

    // Return the full surah audio URL pattern
    const audioUrl = `${process.env.AUDIO_CDN_URL}/${reciter}/${String(surahNumber).padStart(3, '0')}.mp3`;

    res.json({
      success: true,
      data: {
        surah: surahNumber,
        reciter: reciterData,
        audioUrl,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch surah audio.',
    });
  }
});

module.exports = router;
