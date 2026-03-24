/**
 * AdminLog Model
 * Audit trail for admin actions
 */

const { sequelize, Sequelize } = require('../config/database');

const AdminLog = sequelize.define('AdminLog', {
  id: {
    type: Sequelize.UUID,
    defaultValue: Sequelize.UUIDV4,
    primaryKey: true,
  },
  adminId: {
    type: Sequelize.UUID,
    allowNull: false,
    references: {
      model: 'users',
      key: 'id',
    },
  },
  action: {
    type: Sequelize.STRING(100),
    allowNull: false,
  },
  entityType: {
    type: Sequelize.ENUM('user', 'content', 'ad', 'payment', 'setting', 'notification', 'system'),
    allowNull: false,
  },
  entityId: {
    type: Sequelize.STRING(255),
    allowNull: true,
  },
  oldValues: {
    type: Sequelize.JSON,
    allowNull: true,
  },
  newValues: {
    type: Sequelize.JSON,
    allowNull: true,
  },
  description: {
    type: Sequelize.TEXT,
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
}, {
  tableName: 'admin_logs',
  timestamps: true,
  indexes: [
    { fields: ['adminId'] },
    { fields: ['action'] },
    { fields: ['entityType'] },
    { fields: ['createdAt'] },
  ],
});

module.exports = AdminLog;
