/**
 * SearchLog Model
 * Tracks user searches for analytics
 */

const { sequelize, Sequelize } = require('../config/database');

const SearchLog = sequelize.define('SearchLog', {
  id: {
    type: Sequelize.UUID,
    defaultValue: Sequelize.UUIDV4,
    primaryKey: true,
  },
  userId: {
    type: Sequelize.UUID,
    allowNull: true,
    references: {
      model: 'users',
      key: 'id',
    },
  },
  query: {
    type: Sequelize.STRING(500),
    allowNull: false,
  },
  type: {
    type: Sequelize.ENUM('text', 'theme', 'voice'),
    defaultValue: 'text',
  },
  resultsCount: {
    type: Sequelize.INTEGER,
    defaultValue: 0,
  },
  clickedResult: {
    type: Sequelize.STRING(10),
    allowNull: true,
  },
  searchDuration: {
    type: Sequelize.INTEGER,
    allowNull: true,
    comment: 'Search time in milliseconds',
  },
  ipAddress: {
    type: Sequelize.STRING(45),
    allowNull: true,
  },
  userAgent: {
    type: Sequelize.STRING(500),
    allowNull: true,
  },
}, {
  tableName: 'search_logs',
  timestamps: true,
  indexes: [
    { fields: ['userId'] },
    { fields: ['query'] },
    { fields: ['createdAt'] },
  ],
});

module.exports = SearchLog;
