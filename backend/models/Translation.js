/**
 * Translation Model
 * Stores translations for each ayah in multiple languages
 */

const { sequelize, Sequelize } = require('../config/database');

const Translation = sequelize.define('Translation', {
  id: {
    type: Sequelize.UUID,
    defaultValue: Sequelize.UUIDV4,
    primaryKey: true,
  },
  ayahId: {
    type: Sequelize.UUID,
    allowNull: false,
    references: {
      model: 'ayahs',
      key: 'id',
    },
  },
  verseKey: {
    type: Sequelize.STRING(10),
    allowNull: false,
  },
  translatorId: {
    type: Sequelize.STRING(50),
    allowNull: false,
    comment: 'e.g., sahih_international, yusuf_ali, clear_quran',
  },
  language: {
    type: Sequelize.STRING(10),
    allowNull: false,
    defaultValue: 'en',
  },
  text: {
    type: Sequelize.TEXT,
    allowNull: false,
  },
  footnotes: {
    type: Sequelize.JSON,
    defaultValue: [],
  },
  isPrimary: {
    type: Sequelize.BOOLEAN,
    defaultValue: false,
    comment: 'Whether this is the primary/default translation',
  },
  isPremium: {
    type: Sequelize.BOOLEAN,
    defaultValue: false,
    comment: 'Whether this translation requires premium access',
  },
  isActive: {
    type: Sequelize.BOOLEAN,
    defaultValue: true,
  },
}, {
  tableName: 'translations',
  timestamps: true,
  indexes: [
    { fields: ['ayahId'] },
    { fields: ['verseKey'] },
    { fields: ['translatorId'] },
    { fields: ['language'] },
    { fields: ['isActive'] },
    { fields: ['ayahId', 'translatorId'] },
  ],
});

module.exports = Translation;
