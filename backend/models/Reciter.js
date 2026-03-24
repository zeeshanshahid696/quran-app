/**
 * Reciter Model
 * Information about Quran reciters (Qaris)
 */

const { sequelize, Sequelize } = require('../config/database');

const Reciter = sequelize.define('Reciter', {
  id: {
    type: Sequelize.UUID,
    defaultValue: Sequelize.UUIDV4,
    primaryKey: true,
  },
  reciterId: {
    type: Sequelize.STRING(50),
    allowNull: false,
    unique: true,
    comment: 'e.g., alafasy, sudais, basit',
  },
  name: {
    type: Sequelize.STRING(100),
    allowNull: false,
  },
  arabicName: {
    type: Sequelize.STRING(100),
    allowNull: false,
  },
  biography: {
    type: Sequelize.TEXT,
    allowNull: true,
  },
  photoUrl: {
    type: Sequelize.STRING(500),
    allowNull: true,
  },
  riwayah: {
    type: Sequelize.ENUM('Hafs', 'Warsh', 'Qalun', 'Al-Duri', 'Al-Susi', 'Khalaf', 'Khallad'),
    defaultValue: 'Hafs',
  },
  style: {
    type: Sequelize.ENUM('Mujawwad', 'Murattal', 'Muhaddith', 'Tahqeeq'),
    defaultValue: 'Murattal',
  },
  bitrate: {
    type: Sequelize.ENUM('64kbps', '128kbps', '192kbps', '256kbps', '320kbps'),
    defaultValue: '128kbps',
  },
  totalSizeMB: {
    type: Sequelize.INTEGER,
    allowNull: true,
  },
  isPremium: {
    type: Sequelize.BOOLEAN,
    defaultValue: false,
  },
  isFeatured: {
    type: Sequelize.BOOLEAN,
    defaultValue: false,
  },
  downloadCount: {
    type: Sequelize.INTEGER,
    defaultValue: 0,
  },
  playCount: {
    type: Sequelize.INTEGER,
    defaultValue: 0,
  },
  isActive: {
    type: Sequelize.BOOLEAN,
    defaultValue: true,
  },
}, {
  tableName: 'reciters',
  timestamps: true,
  indexes: [
    { fields: ['reciterId'] },
    { fields: ['riwayah'] },
    { fields: ['style'] },
    { fields: ['isPremium'] },
    { fields: ['isFeatured'] },
    { fields: ['isActive'] },
  ],
});

module.exports = Reciter;
