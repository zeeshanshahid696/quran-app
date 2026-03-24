/**
 * Tafsir Model
 * Stores commentary/exegesis for each ayah
 */

const { sequelize, Sequelize } = require('../config/database');

const Tafsir = sequelize.define('Tafsir', {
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
  sourceId: {
    type: Sequelize.STRING(50),
    allowNull: false,
    comment: 'e.g., ibn_kathir, jalalayn, maariful_quran',
  },
  sourceName: {
    type: Sequelize.STRING(100),
    allowNull: false,
  },
  author: {
    type: Sequelize.STRING(100),
    allowNull: true,
  },
  language: {
    type: Sequelize.STRING(10),
    defaultValue: 'en',
  },
  introduction: {
    type: Sequelize.TEXT,
    allowNull: true,
    comment: 'Sabab al-nuzul (reason of revelation)',
  },
  explanation: {
    type: Sequelize.TEXT,
    allowNull: false,
  },
  relatedVerses: {
    type: Sequelize.JSON,
    defaultValue: [],
    comment: 'Cross-references to other verses',
  },
  complexity: {
    type: Sequelize.ENUM('beginner', 'intermediate', 'advanced'),
    defaultValue: 'intermediate',
  },
  isSummarized: {
    type: Sequelize.BOOLEAN,
    defaultValue: false,
  },
  isPremium: {
    type: Sequelize.BOOLEAN,
    defaultValue: false,
  },
  isActive: {
    type: Sequelize.BOOLEAN,
    defaultValue: true,
  },
}, {
  tableName: 'tafsirs',
  timestamps: true,
  indexes: [
    { fields: ['ayahId'] },
    { fields: ['verseKey'] },
    { fields: ['sourceId'] },
    { fields: ['complexity'] },
    { fields: ['isActive'] },
  ],
});

module.exports = Tafsir;
