/**
 * System Settings Model
 * Stores app configuration including OAuth, payment gateways, etc.
 */

const { sequelize, Sequelize } = require('../config/database');

const SystemSetting = sequelize.define('SystemSetting', {
  id: {
    type: Sequelize.UUID,
    defaultValue: Sequelize.UUIDV4,
    primaryKey: true,
  },
  key: {
    type: Sequelize.STRING(100),
    allowNull: false,
    unique: true,
  },
  value: {
    type: Sequelize.TEXT,
    allowNull: true,
  },
  category: {
    type: Sequelize.ENUM('oauth', 'payment', 'app', 'email', 'push', 'ads', 'limits', 'subscription'),
    defaultValue: 'app',
  },
  description: {
    type: Sequelize.STRING(500),
    allowNull: true,
  },
  isEncrypted: {
    type: Sequelize.BOOLEAN,
    defaultValue: false,
  },
  updatedAt: {
    type: Sequelize.DATE,
    defaultValue: Sequelize.NOW,
  },
  updatedBy: {
    type: Sequelize.UUID,
    allowNull: true,
  },
}, {
  tableName: 'system_settings',
  timestamps: true,
  indexes: [
    { fields: ['key'], unique: true },
    { fields: ['category'] },
  ],
});

// Default settings
SystemSetting.getDefaultSettings = () => ({
  // OAuth - Google
  'oauth.google.enabled': { value: 'false', category: 'oauth', description: 'Enable Google OAuth' },
  'oauth.google.clientId': { value: '', category: 'oauth', description: 'Google OAuth Client ID', isEncrypted: true },
  'oauth.google.clientSecret': { value: '', category: 'oauth', description: 'Google OAuth Client Secret', isEncrypted: true },
  
  // OAuth - Apple
  'oauth.apple.enabled': { value: 'false', category: 'oauth', description: 'Enable Apple OAuth' },
  'oauth.apple.clientId': { value: '', category: 'oauth', description: 'Apple Services ID', isEncrypted: true },
  'oauth.apple.teamId': { value: '', category: 'oauth', description: 'Apple Team ID' },
  'oauth.apple.keyId': { value: '', category: 'oauth', description: 'Apple Key ID' },
  'oauth.apple.privateKey': { value: '', category: 'oauth', description: 'Apple Private Key', isEncrypted: true },
  
  // Payment - Stripe
  'payment.stripe.enabled': { value: 'false', category: 'payment', description: 'Enable Stripe Payments' },
  'payment.stripe.publishableKey': { value: '', category: 'payment', description: 'Stripe Publishable Key' },
  'payment.stripe.secretKey': { value: '', category: 'payment', description: 'Stripe Secret Key', isEncrypted: true },
  'payment.stripe.webhookSecret': { value: '', category: 'payment', description: 'Stripe Webhook Secret', isEncrypted: true },
  
  // Payment - Apple Pay
  'payment.applePay.enabled': { value: 'false', category: 'payment', description: 'Enable Apple Pay' },
  'payment.applePay.merchantId': { value: '', category: 'payment', description: 'Apple Pay Merchant ID' },
  
  // Payment - Google Pay
  'payment.googlePay.enabled': { value: 'false', category: 'payment', description: 'Enable Google Pay' },
  'payment.googlePay.merchantId': { value: '', category: 'payment', description: 'Google Pay Merchant ID' },
  
  // App Settings
  'app.name': { value: 'Quran App', category: 'app', description: 'App Name' },
  'app.supportEmail': { value: 'support@quranapp.com', category: 'app', description: 'Support Email' },
  'app.privacyPolicyUrl': { value: 'https://quranapp.com/privacy', category: 'app', description: 'Privacy Policy URL' },
  'app.termsUrl': { value: 'https://quranapp.com/terms', category: 'app', description: 'Terms of Service URL' },
  
  // Subscription Pricing
  'subscription.monthlyPrice': { value: '9.00', category: 'app', description: 'Monthly subscription price (USD)' },
  'subscription.yearlyPrice': { value: '39.00', category: 'app', description: 'Yearly subscription price (USD)' },
  'subscription.lifetimePrice': { value: '99.00', category: 'app', description: 'Lifetime subscription price (USD)' },
  
  // Free Limits
  'limits.freeTranslations': { value: '3', category: 'app', description: 'Free user translation limit' },
  'limits.freeReciters': { value: '3', category: 'app', description: 'Free user reciter limit' },
  'limits.freeMemorization': { value: '10', category: 'app', description: 'Free user memorization items limit' },
  
  // Subscription Currency
  'subscription.currency': { value: 'AED', category: 'app', description: 'Subscription currency' },
  
  // Ad Settings
  'ads.enabled': { value: 'true', category: 'ads', description: 'Enable ads for free users' },
  'ads.bannerEnabled': { value: 'true', category: 'ads', description: 'Enable banner ads' },
  'ads.interstitialEnabled': { value: 'false', category: 'ads', description: 'Enable interstitial ads' },
  'ads.showOnHome': { value: 'true', category: 'ads', description: 'Show ads on home screen' },
  'ads.showOnReading': { value: 'true', category: 'ads', description: 'Show ads on reading page' },
  'ads.showAfterSurah': { value: 'false', category: 'ads', description: 'Show ads after surah completion' },
  'ads.freeUsersOnly': { value: 'true', category: 'ads', description: 'Show ads only for free users' },
  'ads.interstitialFrequency': { value: '3', category: 'ads', description: 'Interstitial ad frequency' },
  'ads.bannerRefreshRate': { value: '60', category: 'ads', description: 'Banner refresh rate in seconds' },
  
  // AdMob Settings
  'ads.admob.enabled': { value: 'false', category: 'ads', description: 'Enable Google AdMob' },
  'ads.admob.appId': { value: '', category: 'ads', description: 'AdMob App ID' },
  'ads.admob.bannerUnitId': { value: '', category: 'ads', description: 'AdMob Banner Unit ID' },
  'ads.admob.interstitialUnitId': { value: '', category: 'ads', description: 'AdMob Interstitial Unit ID' },
  'ads.admob.rewardedUnitId': { value: '', category: 'ads', description: 'AdMob Rewarded Unit ID' },
  
  // Facebook Audience Network
  'ads.fan.enabled': { value: 'false', category: 'ads', description: 'Enable Facebook Audience Network' },
  'ads.fan.bannerPlacementId': { value: '', category: 'ads', description: 'FAN Banner Placement ID' },
  'ads.fan.interstitialPlacementId': { value: '', category: 'ads', description: 'FAN Interstitial Placement ID' },
  
  // Custom Ads
  'ads.custom.enabled': { value: 'false', category: 'ads', description: 'Enable custom ads' },
  'ads.showOnBookmarks': { value: 'false', category: 'ads', description: 'Show ads on bookmarks' },
});

module.exports = SystemSetting;
