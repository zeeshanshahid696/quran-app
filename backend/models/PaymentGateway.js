/**
 * Payment Gateway Model
 * Stores payment gateway configurations
 */

const { sequelize, Sequelize } = require('../config/database');

const PaymentGateway = sequelize.define('PaymentGateway', {
  id: {
    type: Sequelize.STRING(50),
    primaryKey: true,
  },
  name: {
    type: Sequelize.STRING(100),
    allowNull: false,
  },
  type: {
    type: Sequelize.ENUM('paypal', 'stripe', 'crypto', 'bank', 'mamopay'),
    allowNull: false,
  },
  enabled: {
    type: Sequelize.BOOLEAN,
    defaultValue: false,
  },
  configured: {
    type: Sequelize.BOOLEAN,
    defaultValue: false,
  },
  testMode: {
    type: Sequelize.BOOLEAN,
    defaultValue: true,
  },
  credentials: {
    type: Sequelize.JSON,
    defaultValue: {},
  },
  fees: {
    type: Sequelize.JSON,
    defaultValue: { percentage: 2.9, fixed: 0.30 },
  },
  stats: {
    type: Sequelize.JSON,
    defaultValue: { totalTransactions: 0, totalVolume: 0, successRate: 0 },
  },
}, {
  tableName: 'payment_gateways',
  timestamps: true,
});

module.exports = PaymentGateway;
