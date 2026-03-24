/**
 * AudioFile Model
 * Stores audio file URLs for each ayah by reciter
 */

const { sequelize, Sequelize } = require('../config/database');

const AudioFile = sequelize.define('AudioFile', {
  id: {
    type: Sequelize.UUID,
    defaultValue: Sequelize.UUIDV4,
    primaryKey: true,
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
  reciterId: {
    type: Sequelize.UUID,
    allowNull: false,
    references: {
      model: 'reciters',
      key: 'id',
    },
  },
  audioUrl: {
    type: Sequelize.STRING(500),
    allowNull: false,
  },
  duration: {
    type: Sequelize.FLOAT,
    allowNull: true,
    comment: 'Duration in seconds',
  },
  fileSize: {
    type: Sequelize.INTEGER,
    allowNull: true,
    comment: 'File size in bytes',
  },
  format: {
    type: Sequelize.ENUM('mp3', 'ogg', 'm4a', 'wav'),
    defaultValue: 'mp3',
  },
  isActive: {
    type: Sequelize.BOOLEAN,
    defaultValue: true,
  },
}, {
  tableName: 'audio_files',
  timestamps: true,
  indexes: [
    { fields: ['ayahId'] },
    { fields: ['verseKey'] },
    { fields: ['reciterId'] },
    { fields: ['isActive'] },
    { unique: true, fields: ['ayahId', 'reciterId'] },
  ],
});

module.exports = AudioFile;
