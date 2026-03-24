/**
 * BookmarkFolder Model
 * Organizes bookmarks into folders
 */

const { sequelize, Sequelize } = require('../config/database');

const BookmarkFolder = sequelize.define('BookmarkFolder', {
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
  name: {
    type: Sequelize.STRING(100),
    allowNull: false,
  },
  description: {
    type: Sequelize.TEXT,
    allowNull: true,
  },
  color: {
    type: Sequelize.STRING(7),
    defaultValue: '#4CAF50',
    comment: 'Hex color code',
  },
  icon: {
    type: Sequelize.STRING(50),
    defaultValue: 'bookmark',
  },
  sortOrder: {
    type: Sequelize.INTEGER,
    defaultValue: 0,
  },
  isDefault: {
    type: Sequelize.BOOLEAN,
    defaultValue: false,
    comment: 'System folder that cannot be deleted',
  },
  isEncrypted: {
    type: Sequelize.BOOLEAN,
    defaultValue: false,
  },
  encryptionKey: {
    type: Sequelize.STRING(255),
    allowNull: true,
  },
}, {
  tableName: 'bookmark_folders',
  timestamps: true,
  indexes: [
    { fields: ['userId'] },
  ],
});

module.exports = BookmarkFolder;
