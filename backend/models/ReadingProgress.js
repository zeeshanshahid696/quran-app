/**
 * ReadingProgress Model
 * Daily reading progress tracking
 */

const { sequelize, Sequelize } = require('../config/database');

const ReadingProgress = sequelize.define('ReadingProgress', {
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
  date: {
    type: Sequelize.DATEONLY,
    allowNull: false,
  },
  versesRead: {
    type: Sequelize.INTEGER,
    defaultValue: 0,
  },
  pagesRead: {
    type: Sequelize.FLOAT,
    defaultValue: 0,
  },
  minutesRead: {
    type: Sequelize.INTEGER,
    defaultValue: 0,
  },
  juzRead: {
    type: Sequelize.JSON,
    defaultValue: [],
  },
  surahsRead: {
    type: Sequelize.JSON,
    defaultValue: [],
  },
  versesReadList: {
    type: Sequelize.JSON,
    defaultValue: [],
    comment: 'Array of verse keys read',
  },
  lastReadVerse: {
    type: Sequelize.STRING(10),
    allowNull: true,
  },
  lastReadAt: {
    type: Sequelize.DATE,
    allowNull: true,
  },
  goalAchieved: {
    type: Sequelize.BOOLEAN,
    defaultValue: false,
  },
  streakDay: {
    type: Sequelize.INTEGER,
    defaultValue: 0,
  },
  reflection: {
    type: Sequelize.TEXT,
    allowNull: true,
  },
}, {
  tableName: 'reading_progress',
  timestamps: true,
  indexes: [
    { fields: ['userId'] },
    { fields: ['date'] },
    { fields: ['userId', 'date'] },
    { fields: ['goalAchieved'] },
  ],
});

module.exports = ReadingProgress;
