/**
 * Theme Model
 * Thematic categories for Quranic verses
 */

const { sequelize, Sequelize } = require('../config/database');

const Theme = sequelize.define('Theme', {
  id: {
    type: Sequelize.UUID,
    defaultValue: Sequelize.UUIDV4,
    primaryKey: true,
  },
  themeId: {
    type: Sequelize.STRING(50),
    allowNull: false,
    unique: true,
  },
  title: {
    type: Sequelize.STRING(100),
    allowNull: false,
  },
  arabicTitle: {
    type: Sequelize.STRING(100),
    allowNull: true,
  },
  description: {
    type: Sequelize.TEXT,
    allowNull: true,
  },
  keywords: {
    type: Sequelize.JSON,
    defaultValue: [],
    comment: 'Search keywords for this theme',
  },
  category: {
    type: Sequelize.ENUM('Aqeedah', 'Ibadah', 'Akhlaaq', 'Muamalat', 'Munakahat', 'Jinayat', 'Qisas', 'Tafseer', 'Dua', 'General'),
    defaultValue: 'General',
  },
  color: {
    type: Sequelize.STRING(7),
    defaultValue: '#4CAF50',
  },
  icon: {
    type: Sequelize.STRING(50),
    allowNull: true,
  },
  imageUrl: {
    type: Sequelize.STRING(500),
    allowNull: true,
  },
  verseCount: {
    type: Sequelize.INTEGER,
    defaultValue: 0,
  },
  featuredVerse: {
    type: Sequelize.STRING(10),
    allowNull: true,
  },
  isActive: {
    type: Sequelize.BOOLEAN,
    defaultValue: true,
  },
  sortOrder: {
    type: Sequelize.INTEGER,
    defaultValue: 0,
  },
}, {
  tableName: 'themes',
  timestamps: true,
  indexes: [
    { fields: ['themeId'] },
    { fields: ['category'] },
    { fields: ['isActive'] },
    { fields: ['sortOrder'] },
  ],
});

module.exports = Theme;
