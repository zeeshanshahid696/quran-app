/**
 * AdConfig Model
 * Advertisement configuration and settings
 */

const { sequelize, Sequelize } = require('../config/database');

const AdConfig = sequelize.define('AdConfig', {
  id: {
    type: Sequelize.UUID,
    defaultValue: Sequelize.UUIDV4,
    primaryKey: true,
  },
  name: {
    type: Sequelize.STRING(100),
    allowNull: false,
  },
  adUnitId: {
    type: Sequelize.STRING(255),
    allowNull: false,
    comment: 'AdMob or other ad network unit ID',
  },
  platform: {
    type: Sequelize.ENUM('android', 'ios', 'both'),
    defaultValue: 'both',
  },
  adType: {
    type: Sequelize.ENUM('banner', 'interstitial', 'rewarded', 'native'),
    allowNull: false,
  },
  frequency: {
    type: Sequelize.INTEGER,
    defaultValue: 0,
    comment: 'Show every N actions (0 = always show)',
  },
  showToPremium: {
    type: Sequelize.BOOLEAN,
    defaultValue: false,
  },
  showOnScreens: {
    type: Sequelize.JSON,
    defaultValue: [],
    comment: 'List of screens where ad should appear',
  },
  priority: {
    type: Sequelize.INTEGER,
    defaultValue: 1,
  },
  isActive: {
    type: Sequelize.BOOLEAN,
    defaultValue: true,
  },
  startDate: {
    type: Sequelize.DATE,
    allowNull: true,
  },
  endDate: {
    type: Sequelize.DATE,
    allowNull: true,
  },
  impressionCount: {
    type: Sequelize.INTEGER,
    defaultValue: 0,
  },
  clickCount: {
    type: Sequelize.INTEGER,
    defaultValue: 0,
  },
  revenue: {
    type: Sequelize.DECIMAL(10, 2),
    defaultValue: 0,
  },
}, {
  tableName: 'ad_configs',
  timestamps: true,
  indexes: [
    { fields: ['adUnitId'] },
    { fields: ['adType'] },
    { fields: ['platform'] },
    { fields: ['isActive'] },
    { fields: ['priority'] },
  ],
});

module.exports = AdConfig;
