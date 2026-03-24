/**
 * UserSetting Model
 * User preferences and app settings
 */

const { sequelize, Sequelize } = require('../config/database');

const UserSetting = sequelize.define('UserSetting', {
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
    unique: true,
  },
  // Appearance
  theme: {
    type: Sequelize.ENUM('light', 'dark', 'system'),
    defaultValue: 'system',
  },
  arabicFont: {
    type: Sequelize.STRING(50),
    defaultValue: 'Scheherazade New',
  },
  arabicFontSize: {
    type: Sequelize.INTEGER,
    defaultValue: 24,
  },
  translationFontSize: {
    type: Sequelize.INTEGER,
    defaultValue: 16,
  },
  showTranslation: {
    type: Sequelize.BOOLEAN,
    defaultValue: true,
  },
  showTransliteration: {
    type: Sequelize.BOOLEAN,
    defaultValue: false,
  },
  
  // Audio
  defaultReciter: {
    type: Sequelize.STRING(50),
    defaultValue: 'alafasy',
  },
  audioQuality: {
    type: Sequelize.ENUM('low', 'medium', 'high'),
    defaultValue: 'medium',
  },
  autoPlayNext: {
    type: Sequelize.BOOLEAN,
    defaultValue: true,
  },
  playbackSpeed: {
    type: Sequelize.FLOAT,
    defaultValue: 1.0,
  },
  
  // Notifications
  prayerNotifications: {
    type: Sequelize.BOOLEAN,
    defaultValue: true,
  },
  prayerNotificationTime: {
    type: Sequelize.INTEGER,
    defaultValue: 15,
    comment: 'Minutes before prayer time',
  },
  readingReminders: {
    type: Sequelize.BOOLEAN,
    defaultValue: true,
  },
  readingReminderTime: {
    type: Sequelize.TIME,
    allowNull: true,
  },
  memorizationReminders: {
    type: Sequelize.BOOLEAN,
    defaultValue: true,
  },
  
  // Reading
  defaultTranslation: {
    type: Sequelize.STRING(50),
    defaultValue: 'sahih_international',
  },
  wordByWordEnabled: {
    type: Sequelize.BOOLEAN,
    defaultValue: false,
  },
  tafsirSource: {
    type: Sequelize.STRING(50),
    defaultValue: 'ibn_kathir',
  },
  
  // Privacy
  syncBookmarks: {
    type: Sequelize.BOOLEAN,
    defaultValue: true,
  },
  syncNotes: {
    type: Sequelize.BOOLEAN,
    defaultValue: true,
  },
  encryptNotes: {
    type: Sequelize.BOOLEAN,
    defaultValue: false,
  },
  analyticsOptIn: {
    type: Sequelize.BOOLEAN,
    defaultValue: true,
  },
  
  // Location
  locationLatitude: {
    type: Sequelize.FLOAT,
    allowNull: true,
  },
  locationLongitude: {
    type: Sequelize.FLOAT,
    allowNull: true,
  },
  calculationMethod: {
    type: Sequelize.STRING(20),
    defaultValue: 'MWL',
  },
  
  // Advanced
  offlineMode: {
    type: Sequelize.BOOLEAN,
    defaultValue: false,
  },
  downloadQuality: {
    type: Sequelize.ENUM('low', 'medium', 'high'),
    defaultValue: 'medium',
  },
  autoDownload: {
    type: Sequelize.BOOLEAN,
    defaultValue: false,
  },
  
  // Custom settings JSON for extensibility
  customSettings: {
    type: Sequelize.JSON,
    defaultValue: {},
  },
}, {
  tableName: 'user_settings',
  timestamps: true,
  indexes: [
    { fields: ['userId'] },
  ],
});

module.exports = UserSetting;
