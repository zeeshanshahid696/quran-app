/**
 * MemorizationStatus Model
 * Tracks user progress in Quran memorization (Hifz)
 */

const { sequelize, Sequelize } = require('../config/database');

const MemorizationStatus = sequelize.define('MemorizationStatus', {
  id: {
    type: Sequelize.UUID,
    defaultValue: Sequelize.UUIDV4,
    primaryKey: true,
  },
  userId: {
    type: Sequelize.UUID,
    allowNull: false,
    references: {
      model: 'users',
      key: 'id',
    },
  },
  verseKey: {
    type: Sequelize.STRING(10),
    allowNull: false,
  },
  surahNumber: {
    type: Sequelize.INTEGER,
    allowNull: false,
  },
  ayahNumber: {
    type: Sequelize.INTEGER,
    allowNull: false,
  },
  level: {
    type: Sequelize.ENUM('notStarted', 'learning', 'reviewing', 'memorized', 'mastered'),
    defaultValue: 'notStarted',
  },
  lastReviewed: {
    type: Sequelize.DATE,
    allowNull: true,
  },
  nextReviewDate: {
    type: Sequelize.DATE,
    allowNull: true,
  },
  reviewCount: {
    type: Sequelize.INTEGER,
    defaultValue: 0,
  },
  difficultyRating: {
    type: Sequelize.FLOAT,
    defaultValue: 2.5,
    validate: {
      min: 1,
      max: 5,
    },
  },
  interval: {
    type: Sequelize.INTEGER,
    defaultValue: 0,
    comment: 'Days until next review (SRS algorithm)',
  },
  easeFactor: {
    type: Sequelize.FLOAT,
    defaultValue: 2.5,
    comment: 'SM-2 algorithm ease factor',
  },
  consecutiveCorrect: {
    type: Sequelize.INTEGER,
    defaultValue: 0,
  },
  lapses: {
    type: Sequelize.INTEGER,
    defaultValue: 0,
    comment: 'Number of times forgotten',
  },
  startedAt: {
    type: Sequelize.DATE,
    allowNull: true,
  },
  memorizedAt: {
    type: Sequelize.DATE,
    allowNull: true,
  },
  lastTestedAt: {
    type: Sequelize.DATE,
    allowNull: true,
  },
  testResults: {
    type: Sequelize.JSON,
    defaultValue: [],
    comment: 'History of test results',
  },
}, {
  tableName: 'memorization_status',
  timestamps: true,
  indexes: [
    { fields: ['userId'] },
    { fields: ['verseKey'] },
    { fields: ['level'] },
    { fields: ['nextReviewDate'] },
    { fields: ['userId', 'level'] },
    { unique: true, fields: ['userId', 'verseKey'] },
  ],
});

module.exports = MemorizationStatus;
