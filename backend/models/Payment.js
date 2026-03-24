/**
 * Payment Model
 * Records of all payment transactions
 */

const { sequelize, Sequelize } = require('../config/database');

const Payment = sequelize.define('Payment', {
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
  stripePaymentIntentId: {
    type: Sequelize.STRING(255),
    allowNull: true,
  },
  stripeChargeId: {
    type: Sequelize.STRING(255),
    allowNull: true,
  },
  amount: {
    type: Sequelize.DECIMAL(10, 2),
    allowNull: false,
  },
  currency: {
    type: Sequelize.STRING(3),
    defaultValue: 'USD',
  },
  type: {
    type: Sequelize.ENUM('subscription', 'oneTime', 'refund'),
    allowNull: false,
  },
  status: {
    type: Sequelize.ENUM('pending', 'completed', 'failed', 'refunded', 'cancelled'),
    defaultValue: 'pending',
  },
  description: {
    type: Sequelize.STRING(255),
    allowNull: true,
  },
  metadata: {
    type: Sequelize.JSON,
    defaultValue: {},
  },
  receiptUrl: {
    type: Sequelize.STRING(500),
    allowNull: true,
  },
  failureMessage: {
    type: Sequelize.TEXT,
    allowNull: true,
  },
  refundedAt: {
    type: Sequelize.DATE,
    allowNull: true,
  },
  refundAmount: {
    type: Sequelize.DECIMAL(10, 2),
    allowNull: true,
  },
}, {
  tableName: 'payments',
  timestamps: true,
  indexes: [
    { fields: ['userId'] },
    { fields: ['stripePaymentIntentId'] },
    { fields: ['status'] },
    { fields: ['type'] },
  ],
});

module.exports = Payment;
