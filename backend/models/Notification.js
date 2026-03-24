/**
 * Notification Model
 * Push notifications and in-app messages
 */

const { sequelize, Sequelize } = require('../config/database');

const Notification = sequelize.define('Notification', {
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
    comment: 'null for broadcast notifications',
  },
  type: {
    type: Sequelize.ENUM('prayer', 'reading_reminder', 'memorization', 'general', 'promotional', 'update'),
    allowNull: false,
  },
  title: {
    type: Sequelize.STRING(200),
    allowNull: false,
  },
  body: {
    type: Sequelize.TEXT,
    allowNull: false,
  },
  data: {
    type: Sequelize.JSON,
    defaultValue: {},
    comment: 'Additional payload data',
  },
  imageUrl: {
    type: Sequelize.STRING(500),
    allowNull: true,
  },
  actionUrl: {
    type: Sequelize.STRING(500),
    allowNull: true,
  },
  scheduledAt: {
    type: Sequelize.DATE,
    allowNull: true,
  },
  sentAt: {
    type: Sequelize.DATE,
    allowNull: true,
  },
  readAt: {
    type: Sequelize.DATE,
    allowNull: true,
  },
  isRead: {
    type: Sequelize.BOOLEAN,
    defaultValue: false,
  },
  isSent: {
    type: Sequelize.BOOLEAN,
    defaultValue: false,
  },
  isBroadcast: {
    type: Sequelize.BOOLEAN,
    defaultValue: false,
  },
  targetAudience: {
    type: Sequelize.ENUM('all', 'free', 'premium', 'inactive'),
    defaultValue: 'all',
  },
}, {
  tableName: 'notifications',
  timestamps: true,
  indexes: [
    { fields: ['userId'] },
    { fields: ['type'] },
    { fields: ['isRead'] },
    { fields: ['isSent'] },
    { fields: ['scheduledAt'] },
    { fields: ['isBroadcast'] },
  ],
});

module.exports = Notification;
