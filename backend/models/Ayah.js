/**
 * Ayah Model
 * Contains all 6236 verses of the Quran
 */

const { sequelize, Sequelize } = require('../config/database');

const Ayah = sequelize.define('Ayah', {
  id: {
    type: Sequelize.UUID,
    defaultValue: Sequelize.UUIDV4,
    primaryKey: true,
  },
  verseKey: {
    type: Sequelize.STRING(10),
    allowNull: false,
    unique: true,
    comment: 'Format: surah:ayah (e.g., 2:255)',
  },
  surahId: {
    type: Sequelize.INTEGER,
    allowNull: false,
    references: {
      model: 'surahs',
      key: 'id',
    },
  },
  number: {
    type: Sequelize.INTEGER,
    allowNull: false,
    comment: 'Ayah number within the Surah',
  },
  numberInQuran: {
    type: Sequelize.INTEGER,
    allowNull: false,
    unique: true,
    comment: 'Global ayah number (1-6236)',
  },
  juz: {
    type: Sequelize.INTEGER,
    allowNull: false,
    validate: {
      min: 1,
      max: 30,
    },
  },
  hizb: {
    type: Sequelize.INTEGER,
    allowNull: false,
    validate: {
      min: 1,
      max: 60,
    },
  },
  rubElHizb: {
    type: Sequelize.INTEGER,
    allowNull: false,
    validate: {
      min: 1,
      max: 240,
    },
  },
  manzil: {
    type: Sequelize.INTEGER,
    allowNull: false,
    validate: {
      min: 1,
      max: 7,
    },
  },
  page: {
    type: Sequelize.INTEGER,
    allowNull: false,
    validate: {
      min: 1,
      max: 604,
    },
  },
  ruku: {
    type: Sequelize.INTEGER,
    allowNull: true,
  },
  arabicText: {
    type: Sequelize.TEXT,
    allowNull: false,
    comment: 'Uthmani script',
  },
  arabicTextSimple: {
    type: Sequelize.TEXT,
    allowNull: true,
    comment: 'Simple script without diacritics',
  },
  hasSajda: {
    type: Sequelize.BOOLEAN,
    defaultValue: false,
  },
  sajdaType: {
    type: Sequelize.ENUM('recommended', 'obligatory'),
    allowNull: true,
  },
  charCount: {
    type: Sequelize.INTEGER,
    allowNull: true,
  },
  wordCount: {
    type: Sequelize.INTEGER,
    allowNull: true,
  },
  audioUrl: {
    type: Sequelize.STRING(500),
    allowNull: true,
  },
  imageUrl: {
    type: Sequelize.STRING(500),
    allowNull: true,
    comment: 'URL to scanned Quran page image',
  },
  isActive: {
    type: Sequelize.BOOLEAN,
    defaultValue: true,
  },
}, {
  tableName: 'ayahs',
  timestamps: true,
  indexes: [
    { fields: ['verseKey'] },
    { fields: ['surahId'] },
    { fields: ['number'] },
    { fields: ['juz'] },
    { fields: ['page'] },
    { fields: ['hasSajda'] },
    { fields: ['isActive'] },
    { fields: ['surahId', 'number'] },
  ],
});

module.exports = Ayah;
