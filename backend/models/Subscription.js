/**
 * Subscription Model
 * Handles user subscriptions and payment history
 */

const { sequelize, Sequelize } = require('../config/database');

const Subscription = sequelize.define('Subscription', {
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
  plan: {
    type: Sequelize.ENUM('free', 'monthly', 'yearly', 'lifetime'),
    defaultValue: 'free',
  },
  status: {
    type: Sequelize.ENUM('active', 'cancelled', 'expired', 'pending'),
    defaultValue: 'active',
  },
  startDate: {
    type: Sequelize.DATE,
    allowNull: false,
    defaultValue: Sequelize.NOW,
  },
  endDate: {
    type: Sequelize.DATE,
    allowNull: true,
  },
  price: {
    type: Sequelize.DECIMAL(10, 2),
    allowNull: false,
    defaultValue: 0,
  },
  currency: {
    type: Sequelize.STRING(3),
    defaultValue: 'USD',
  },
  stripeSubscriptionId: {
    type: Sequelize.STRING(255),
    allowNull: true,
  },
  stripePaymentIntentId: {
    type: Sequelize.STRING(255),
    allowNull: true,
  },
  paymentMethod: {
    type: Sequelize.ENUM('stripe', 'apple_pay', 'google_pay', 'free'),
    defaultValue: 'free',
  },
  autoRenew: {
    type: Sequelize.BOOLEAN,
    defaultValue: true,
  },
  trialUsed: {
    type: Sequelize.BOOLEAN,
    defaultValue: false,
  },
  cancelledAt: {
    type: Sequelize.DATE,
    allowNull: true,
  },
  cancelReason: {
    type: Sequelize.TEXT,
    allowNull: true,
  },
}, {
  tableName: 'subscriptions',
  timestamps: true,
  indexes: [
    { fields: ['userId'] },
    { fields: ['status'] },
    { fields: ['stripeSubscriptionId'] },
    { fields: ['endDate'] },
  ],
});

// Class methods
Subscription.getPricing = () => ({
  monthly: {
    price: 9.99,
    currency: 'AED',
    durationDays: 30,
    features: ['all_11_translations', 'unlimited_memorization', 'custom_fonts', 'all_11_reciters', 'ad_free'],
  },
  yearly: {
    price: 99.99,
    currency: 'AED',
    durationDays: 365,
    features: ['all_11_translations', 'unlimited_memorization', 'custom_fonts', 'all_11_reciters', 'ad_free'],
    savings: 17, // percentage saved vs monthly
  },
  lifetime: {
    price: 299.99,
    currency: 'AED',
    durationDays: null, // never expires
    features: ['all_11_translations', 'unlimited_memorization', 'custom_fonts', 'all_11_reciters', 'ad_free', 'priority_support'],
  },
});

Subscription.getFreeLimits = () => ({
  maxTranslations: 3,
  maxMemorizationItems: 10,
  maxReciters: 3,
  customFonts: false,
  adFree: false,
});

module.exports = Subscription;
