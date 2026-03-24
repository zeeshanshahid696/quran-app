/**
 * Surah Model
 * Contains all 114 Surahs of the Quran
 */

const { sequelize, Sequelize } = require('../config/database');

const Surah = sequelize.define('Surah', {
  id: {
    type: Sequelize.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  number: {
    type: Sequelize.INTEGER,
    allowNull: false,
    unique: true,
    validate: {
      min: 1,
      max: 114,
    },
  },
  name: {
    type: Sequelize.STRING(100),
    allowNull: false,
  },
  arabicName: {
    type: Sequelize.STRING(100),
    allowNull: false,
  },
  englishName: {
    type: Sequelize.STRING(100),
    allowNull: false,
  },
  revelationType: {
    type: Sequelize.ENUM('Meccan', 'Medinan'),
    allowNull: false,
  },
  verseCount: {
    type: Sequelize.INTEGER,
    allowNull: false,
  },
  pageStart: {
    type: Sequelize.INTEGER,
    allowNull: false,
  },
  pageEnd: {
    type: Sequelize.INTEGER,
    allowNull: false,
  },
  juzStart: {
    type: Sequelize.INTEGER,
    allowNull: false,
  },
  juzEnd: {
    type: Sequelize.INTEGER,
    allowNull: false,
  },
  rukuCount: {
    type: Sequelize.INTEGER,
    defaultValue: 0,
  },
  manzil: {
    type: Sequelize.INTEGER,
    allowNull: true,
    validate: {
      min: 1,
      max: 7,
    },
  },
  sajdaVerses: {
    type: Sequelize.JSON,
    defaultValue: [],
    comment: 'Array of verse numbers where sajda is recommended',
  },
  bismillahPre: {
    type: Sequelize.BOOLEAN,
    defaultValue: true,
    comment: 'Whether Bismillah appears before the Surah',
  },
  description: {
    type: Sequelize.TEXT,
    allowNull: true,
  },
  keywords: {
    type: Sequelize.JSON,
    defaultValue: [],
  },
  isActive: {
    type: Sequelize.BOOLEAN,
    defaultValue: true,
  },
}, {
  tableName: 'surahs',
  timestamps: true,
  indexes: [
    { fields: ['number'] },
    { fields: ['revelationType'] },
    { fields: ['isActive'] },
  ],
});

module.exports = Surah;
