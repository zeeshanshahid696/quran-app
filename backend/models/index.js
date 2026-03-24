/**
 * Database Models Index
 * All models are defined and exported here
 */

const { sequelize, Sequelize } = require('../config/database');

// Import all models
const User = require('./User');
const Surah = require('./Surah');
const Ayah = require('./Ayah');
const Translation = require('./Translation');
const Tafsir = require('./Tafsir');
const WordAnalysis = require('./WordAnalysis');
const Reciter = require('./Reciter');
const AudioFile = require('./AudioFile');
const Bookmark = require('./Bookmark');
const BookmarkFolder = require('./BookmarkFolder');
const MemorizationStatus = require('./MemorizationStatus');
const ReadingGoal = require('./ReadingGoal');
const ReadingProgress = require('./ReadingProgress');
const Theme = require('./Theme');
const ThemeAyah = require('./ThemeAyah');
const Payment = require('./Payment');
const Subscription = require('./Subscription');
const SystemSetting = require('./SystemSetting');
const AdConfig = require('./AdConfig');
const Notification = require('./Notification');
const UserSetting = require('./UserSetting');
const SearchLog = require('./SearchLog');
const UserActivity = require('./UserActivity');
const AdminLog = require('./AdminLog');
const PaymentGateway = require('./PaymentGateway');

// Define associations

// User associations
User.hasMany(Bookmark, { foreignKey: 'userId', onDelete: 'CASCADE' });
User.hasMany(BookmarkFolder, { foreignKey: 'userId', onDelete: 'CASCADE' });
User.hasMany(MemorizationStatus, { foreignKey: 'userId', onDelete: 'CASCADE' });
User.hasMany(ReadingProgress, { foreignKey: 'userId', onDelete: 'CASCADE' });
User.hasMany(Payment, { foreignKey: 'userId', onDelete: 'CASCADE' });
User.hasMany(Notification, { foreignKey: 'userId', onDelete: 'CASCADE' });
User.hasOne(UserSetting, { foreignKey: 'userId', onDelete: 'CASCADE' });
User.hasOne(Subscription, { foreignKey: 'userId', onDelete: 'CASCADE' });

// Surah associations
Surah.hasMany(Ayah, { foreignKey: 'surahId', onDelete: 'CASCADE' });

// Ayah associations
Ayah.belongsTo(Surah, { foreignKey: 'surahId' });
Ayah.hasMany(Translation, { foreignKey: 'ayahId', onDelete: 'CASCADE' });
Ayah.hasMany(Tafsir, { foreignKey: 'ayahId', onDelete: 'CASCADE' });
Ayah.hasMany(WordAnalysis, { foreignKey: 'ayahId', onDelete: 'CASCADE' });
Ayah.hasMany(AudioFile, { foreignKey: 'ayahId', onDelete: 'CASCADE' });

// Translation associations
Translation.belongsTo(Ayah, { foreignKey: 'ayahId' });

// Tafsir associations
Tafsir.belongsTo(Ayah, { foreignKey: 'ayahId' });

// WordAnalysis associations
WordAnalysis.belongsTo(Ayah, { foreignKey: 'ayahId' });

// Reciter associations
Reciter.hasMany(AudioFile, { foreignKey: 'reciterId', onDelete: 'CASCADE' });

// AudioFile associations
AudioFile.belongsTo(Ayah, { foreignKey: 'ayahId' });
AudioFile.belongsTo(Reciter, { foreignKey: 'reciterId' });

// Bookmark associations
Bookmark.belongsTo(User, { foreignKey: 'userId' });
Bookmark.belongsTo(BookmarkFolder, { foreignKey: 'folderId' });

// BookmarkFolder associations
BookmarkFolder.belongsTo(User, { foreignKey: 'userId' });
BookmarkFolder.hasMany(Bookmark, { foreignKey: 'folderId', onDelete: 'CASCADE' });

// MemorizationStatus associations
MemorizationStatus.belongsTo(User, { foreignKey: 'userId' });

// ReadingProgress associations
ReadingProgress.belongsTo(User, { foreignKey: 'userId' });

// Theme associations
Theme.belongsToMany(Ayah, { through: ThemeAyah, foreignKey: 'themeId', otherKey: 'ayahId' });

// ThemeAyah associations
ThemeAyah.belongsTo(Theme, { foreignKey: 'themeId' });
ThemeAyah.belongsTo(Ayah, { foreignKey: 'ayahId' });

// Payment associations
Payment.belongsTo(User, { foreignKey: 'userId' });

// Subscription associations
Subscription.belongsTo(User, { foreignKey: 'userId' });

// Notification associations
Notification.belongsTo(User, { foreignKey: 'userId' });

// UserSetting associations
UserSetting.belongsTo(User, { foreignKey: 'userId' });

module.exports = {
  sequelize,
  Sequelize,
  User,
  Surah,
  Ayah,
  Translation,
  Tafsir,
  WordAnalysis,
  Reciter,
  AudioFile,
  Bookmark,
  BookmarkFolder,
  MemorizationStatus,
  ReadingGoal,
  ReadingProgress,
  Theme,
  ThemeAyah,
  Payment,
  Subscription,
  SystemSetting,
  AdConfig,
  Notification,
  UserSetting,
  SearchLog,
  UserActivity,
  AdminLog,
  PaymentGateway,
};
