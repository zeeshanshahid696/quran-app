/**
 * Theme Routes
 * Thematic categories for Quranic verses
 */

const express = require('express');
const router = express.Router();
const { Theme, ThemeAyah, Ayah } = require('../models');

// Get all themes
router.get('/', async (req, res) => {
  try {
    const { category, page = 1, limit = 50 } = req.query;

    const where = { isActive: true };
    if (category) where.category = category;

    const themes = await Theme.findAndCountAll({
      where,
      order: [['sortOrder', 'ASC'], ['title', 'ASC']],
      offset: (page - 1) * limit,
      limit: parseInt(limit),
    });

    res.json({
      success: true,
      data: {
        themes: themes.rows,
        total: themes.count,
        page: parseInt(page),
        totalPages: Math.ceil(themes.count / limit),
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch themes.',
    });
  }
});

// Get single theme with ayahs
router.get('/:themeId', async (req, res) => {
  try {
    const { themeId } = req.params;
    const { page = 1, limit = 20 } = req.query;

    const theme = await Theme.findOne({
      where: { themeId, isActive: true },
    });

    if (!theme) {
      return res.status(404).json({
        success: false,
        message: 'Theme not found.',
      });
    }

    const themeAyahs = await ThemeAyah.findAndCountAll({
      where: { themeId: theme.id },
      include: [{
        model: Ayah,
        where: { isActive: true },
      }],
      order: [['relevance', 'ASC']],
      offset: (page - 1) * limit,
      limit: parseInt(limit),
    });

    res.json({
      success: true,
      data: {
        theme,
        ayahs: themeAyahs.rows.map(ta => ({
          ...ta.Ayah.toJSON(),
          relevance: ta.relevance,
          notes: ta.notes,
        })),
        total: themeAyahs.count,
        page: parseInt(page),
        totalPages: Math.ceil(themeAyahs.count / limit),
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch theme.',
    });
  }
});

// Get themes by category
router.get('/category/:category', async (req, res) => {
  try {
    const { category } = req.params;

    const themes = await Theme.findAll({
      where: { category, isActive: true },
      order: [['title', 'ASC']],
    });

    res.json({
      success: true,
      data: { themes },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch themes.',
    });
  }
});

module.exports = router;
