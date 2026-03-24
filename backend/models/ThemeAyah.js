/**
 * ThemeAyah Model
 * Junction table for many-to-many relationship between themes and ayahs
 */

const { sequelize, Sequelize } = require('../config/database');

const ThemeAyah = sequelize.define('ThemeAyah', {
  id: {
    type: Sequelize.UUID,
    defaultValue: Sequelize.UUIDV4,
    primaryKey: true,
  },
  themeId: {
    type: Sequelize.UUID,
    allowNull: false,
    references: {
      model: 'themes',
      key: 'id',
    },
  },
  ayahId: {
    type: Sequelize.UUID,
    allowNull: false,
    references: {
      model: 'ayahs',
      key: 'id',
    },
  },
  verseKey: {
    type: Sequelize.STRING(10),
    allowNull: false,
  },
  relevance: {
    type: Sequelize.ENUM('primary', 'secondary', 'related'),
    defaultValue: 'primary',
  },
  notes: {
    type: Sequelize.TEXT,
    allowNull: true,
  },
}, {
  tableName: 'theme_ayahs',
  timestamps: true,
  indexes: [
    { fields: ['themeId'] },
    { fields: ['ayahId'] },
    { fields: ['verseKey'] },
    { unique: true, fields: ['themeId', 'ayahId'] },
  ],
});

module.exports = ThemeAyah;
