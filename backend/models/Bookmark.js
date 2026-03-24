/**
 * Bookmark Model
 * User bookmarks for ayahs
 */

const { sequelize, Sequelize } = require('../config/database');

const Bookmark = sequelize.define('Bookmark', {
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
  verseKey: {
    type: Sequelize.STRING(10),
    allowNull: false,
  },
  surahNumber: {
    type: Sequelize.INTEGER,
    allowNull: false,
  },
  ayahNumber: {
    type: Sequelize.INTEGER,
    allowNull: false,
  },
  folderId: {
    type: Sequelize.UUID,
    allowNull: true,
    references: {
      model: 'bookmark_folders',
      key: 'id',
    },
  },
  note: {
    type: Sequelize.TEXT,
    allowNull: true,
  },
  tags: {
    type: Sequelize.JSON,
    defaultValue: [],
  },
  color: {
    type: Sequelize.STRING(7),
    allowNull: true,
  },
  isFavorite: {
    type: Sequelize.BOOLEAN,
    defaultValue: false,
  },
  isEncrypted: {
    type: Sequelize.BOOLEAN,
    defaultValue: false,
  },
  encryptedNote: {
    type: Sequelize.TEXT,
    allowNull: true,
  },
  lastReadAt: {
    type: Sequelize.DATE,
    allowNull: true,
  },
  readCount: {
    type: Sequelize.INTEGER,
    defaultValue: 0,
  },
}, {
  tableName: 'bookmarks',
  timestamps: true,
  indexes: [
    { fields: ['userId'] },
    { fields: ['verseKey'] },
    { fields: ['folderId'] },
    { fields: ['isFavorite'] },
    { unique: true, fields: ['userId', 'verseKey'] },
  ],
});

module.exports = Bookmark;
