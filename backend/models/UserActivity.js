/**
 * UserActivity Model
 * Tracks user activity for analytics and engagement
 */

const { sequelize, Sequelize } = require('../config/database');

const UserActivity = sequelize.define('UserActivity', {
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
  activityType: {
    type: Sequelize.ENUM('login', 'logout', 'read', 'listen', 'bookmark', 'memorize', 'search', 'share', 'purchase', 'setting_change'),
    allowNull: false,
  },
  details: {
    type: Sequelize.JSON,
    defaultValue: {},
  },
  sessionId: {
    type: Sequelize.STRING(255),
    allowNull: true,
  },
  ipAddress: {
    type: Sequelize.STRING(45),
    allowNull: true,
  },
  userAgent: {
    type: Sequelize.STRING(500),
    allowNull: true,
  },
  deviceInfo: {
    type: Sequelize.JSON,
    allowNull: true,
  },
}, {
  tableName: 'user_activities',
  timestamps: true,
  indexes: [
    { fields: ['userId'] },
    { fields: ['activityType'] },
    { fields: ['createdAt'] },
    { fields: ['userId', 'activityType'] },
  ],
});

module.exports = UserActivity;
