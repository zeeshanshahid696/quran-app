/**
 * ReadingGoal Model
 * User-defined reading goals and targets
 */

const { sequelize, Sequelize } = require('../config/database');

const ReadingGoal = sequelize.define('ReadingGoal', {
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
  type: {
    type: Sequelize.ENUM('verses', 'pages', 'minutes', 'juz', 'surah'),
    allowNull: false,
  },
  target: {
    type: Sequelize.INTEGER,
    allowNull: false,
    comment: 'Daily target amount',
  },
  title: {
    type: Sequelize.STRING(100),
    allowNull: true,
  },
  description: {
    type: Sequelize.TEXT,
    allowNull: true,
  },
  activeDays: {
    type: Sequelize.JSON,
    defaultValue: [0, 1, 2, 3, 4, 5, 6],
    comment: 'Days of week (0=Sunday, 6=Saturday)',
  },
  reminderEnabled: {
    type: Sequelize.BOOLEAN,
    defaultValue: true,
  },
  reminderTime: {
    type: Sequelize.TIME,
    allowNull: true,
  },
  startDate: {
    type: Sequelize.DATEONLY,
    allowNull: true,
  },
  endDate: {
    type: Sequelize.DATEONLY,
    allowNull: true,
  },
  isActive: {
    type: Sequelize.BOOLEAN,
    defaultValue: true,
  },
}, {
  tableName: 'reading_goals',
  timestamps: true,
  indexes: [
    { fields: ['userId'] },
    { fields: ['isActive'] },
  ],
});

module.exports = ReadingGoal;
