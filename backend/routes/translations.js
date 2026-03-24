/**
 * Translation Routes
 * Available translations management
 */

const express = require('express');
const router = express.Router();
const { Translation } = require('../models');
const { authenticate, requirePremium } = require('../middleware/auth');

// Premium translation IDs (only for paid users)
const PREMIUM_TRANSLATIONS = [
  'clear_quran',
  'dr_mustafa_khattab',
  'mufti_taqi_usmani',
  'abdul_haleem',
  'arberry',
  'asad',
  'daryabadi',
  'hilali_khan',
];

// Free translation IDs (available to all users)
const FREE_TRANSLATIONS = [
  'sahih_international',
  'yusuf_ali',
  'pickthall',
];

// Static translator metadata
const TRANSLATOR_METADATA = {
  // Free translations
  sahih_international: {
    id: 'sahih_international',
    name: 'Sahih International',
    author: 'Saheeh International',
    language: 'en',
    description: 'Clear and easy to understand',
    isPremium: false,
    verseCount: 6236,
  },
  yusuf_ali: {
    id: 'yusuf_ali',
    name: 'Abdullah Yusuf Ali',
    author: 'Abdullah Yusuf Ali',
    language: 'en',
    description: 'Classic translation with commentary',
    isPremium: false,
    verseCount: 6236,
  },
  pickthall: {
    id: 'pickthall',
    name: 'Muhammad Pickthall',
    author: 'Marmaduke Pickthall',
    language: 'en',
    description: 'Traditional English translation',
    isPremium: false,
    verseCount: 6236,
  },
  // Premium translations
  clear_quran: {
    id: 'clear_quran',
    name: 'The Clear Quran',
    author: 'Dr. Mustafa Khattab',
    language: 'en',
    description: 'Modern and clear translation',
    isPremium: true,
    verseCount: 6236,
  },
  dr_mustafa_khattab: {
    id: 'dr_mustafa_khattab',
    name: 'Dr. Mustafa Khattab',
    author: 'Dr. Mustafa Khattab',
    language: 'en',
    description: 'Clear and accurate translation',
    isPremium: true,
    verseCount: 6236,
  },
  mufti_taqi_usmani: {
    id: 'mufti_taqi_usmani',
    name: 'Mufti Taqi Usmani',
    author: 'Mufti Muhammad Taqi Usmani',
    language: 'en',
    description: 'Scholarly translation with depth',
    isPremium: true,
    verseCount: 6236,
  },
  abdul_haleem: {
    id: 'abdul_haleem',
    name: 'Abdul Haleem',
    author: 'M.A.S. Abdel Haleem',
    language: 'en',
    description: 'Oxford World Classics',
    isPremium: true,
    verseCount: 6236,
  },
  arberry: {
    id: 'arberry',
    name: 'Arberry',
    author: 'Arthur John Arberry',
    language: 'en',
    description: 'Academic translation',
    isPremium: true,
    verseCount: 6236,
  },
  asad: {
    id: 'asad',
    name: 'Muhammad Asad',
    author: 'Muhammad Asad',
    language: 'en',
    description: 'Message of Quran',
    isPremium: true,
    verseCount: 6236,
  },
  daryabadi: {
    id: 'daryabadi',
    name: 'Daryabadi',
    author: 'Abdul Majid Daryabadi',
    language: 'en',
    description: 'Detailed translation',
    isPremium: true,
    verseCount: 6236,
  },
  hilali_khan: {
    id: 'hilali_khan',
    name: 'Hilali & Khan',
    author: 'Muhammad Muhsin Khan & Muhammad Taqi-ud-Din al-Hilali',
    language: 'en',
    description: 'Interpretation of meanings',
    isPremium: true,
    verseCount: 6236,
  },
};

// Get available translations
router.get('/', async (req, res) => {
  try {
    // Check if user is premium
    let isPremium = false;
    const authHeader = req.headers.authorization;
    
    if (authHeader) {
      try {
        const jwt = require('jsonwebtoken');
        const JWT_SECRET = process.env.JWT_SECRET || 'quran-app-secret-key-2024';
        const token = authHeader.replace('Bearer ', '');
        const decoded = jwt.verify(token, JWT_SECRET);
        const User = require('../models/User');
        const user = await User.findByPk(decoded.id);
        if (user && user.isPremium()) {
          isPremium = true;
        }
      } catch (e) {
        // Invalid token - treat as free user
      }
    }

    // Build translations list based on user status
    const allTranslations = Object.values(TRANSLATOR_METADATA);
    const availableTranslations = isPremium 
      ? allTranslations 
      : allTranslations.filter(t => !t.isPremium);

    res.json({
      success: true,
      data: { 
        translations: availableTranslations,
        isPremium,
        freeLimit: 3,
        totalAvailable: allTranslations.length,
        freeTranslations: FREE_TRANSLATIONS,
        premiumTranslations: PREMIUM_TRANSLATIONS,
      },
    });
  } catch (error) {
    console.error('Translations error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch translations.',
    });
  }
});

// Get translation for specific ayah
router.get('/ayah/:verseKey', async (req, res) => {
  try {
    const { verseKey } = req.params;
    const { translators = '' } = req.query;

    const where = { verseKey, isActive: true };
    if (translators) {
      const translatorList = translators.split(',');
      
      // Check if any premium translators are requested
      const premiumRequested = translatorList.filter(t => PREMIUM_TRANSLATIONS.includes(t));
      
      if (premiumRequested.length > 0) {
        // Verify user is premium
        let isPremium = false;
        const authHeader = req.headers.authorization;
        
        if (authHeader) {
          try {
            const jwt = require('jsonwebtoken');
            const JWT_SECRET = process.env.JWT_SECRET || 'quran-app-secret-key-2024';
            const token = authHeader.replace('Bearer ', '');
            const decoded = jwt.verify(token, JWT_SECRET);
            const User = require('../models/User');
            const user = await User.findByPk(decoded.id);
            if (user && user.isPremium()) {
              isPremium = true;
            }
          } catch (e) {
            // Invalid token
          }
        }
        
        if (!isPremium) {
          // Filter out premium translators for free users
          const allowedTranslators = translatorList.filter(t => FREE_TRANSLATIONS.includes(t));
          where.translatorId = allowedTranslators;
        } else {
          where.translatorId = translatorList;
        }
      } else {
        where.translatorId = translatorList;
      }
    }

    const translations = await Translation.findAll({ where });

    res.json({
      success: true,
      data: { translations },
    });
  } catch (error) {
    console.error('Ayah translation error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch translations.',
    });
  }
});

// Get premium translations list (for upgrade prompts)
router.get('/premium', (req, res) => {
  res.json({
    success: true,
    data: {
      premiumTranslations: PREMIUM_TRANSLATIONS.map(id => ({
        id,
        ...TRANSLATOR_METADATA[id]
      })),
      message: 'Unlock 8 additional premium translations with a subscription',
    },
  });
});

module.exports = router;
