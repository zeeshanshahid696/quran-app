/**
 * WordAnalysis Model
 * Word-by-word morphological analysis of Quranic Arabic
 */

const { sequelize, Sequelize } = require('../config/database');

const WordAnalysis = sequelize.define('WordAnalysis', {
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
  wordPosition: {
    type: Sequelize.INTEGER,
    allowNull: false,
    comment: 'Word position in the ayah (1-based)',
  },
  arabicWord: {
    type: Sequelize.STRING(100),
    allowNull: false,
  },
  transliteration: {
    type: Sequelize.STRING(100),
    allowNull: false,
  },
  rootLetters: {
    type: Sequelize.STRING(10),
    allowNull: true,
    comment: 'Triliteral or quadriliteral root',
  },
  partOfSpeech: {
    type: Sequelize.ENUM('noun', 'verb', 'particle', 'pronoun', 'adverb', 'preposition', 'conjunction', 'interjection'),
    allowNull: false,
  },
  grammaticalForm: {
    type: Sequelize.STRING(50),
    allowNull: true,
    comment: 'Case, tense, person, etc.',
  },
  morphologicalPattern: {
    type: Sequelize.STRING(50),
    allowNull: true,
    comment: 'e.g., Faʿāʿil',
  },
  basicMeaning: {
    type: Sequelize.STRING(200),
    allowNull: false,
  },
  detailedMeaning: {
    type: Sequelize.TEXT,
    allowNull: true,
  },
  occurrencesInQuran: {
    type: Sequelize.INTEGER,
    allowNull: true,
  },
  derivedForms: {
    type: Sequelize.JSON,
    defaultValue: [],
  },
  tajweedRules: {
    type: Sequelize.JSON,
    defaultValue: [],
    comment: 'Tajweed rules applicable to this word',
  },
  audioUrl: {
    type: Sequelize.STRING(500),
    allowNull: true,
  },
  isActive: {
    type: Sequelize.BOOLEAN,
    defaultValue: true,
  },
}, {
  tableName: 'word_analyses',
  timestamps: true,
  indexes: [
    { fields: ['ayahId'] },
    { fields: ['verseKey'] },
    { fields: ['arabicWord'] },
    { fields: ['rootLetters'] },
    { fields: ['partOfSpeech'] },
    { fields: ['isActive'] },
  ],
});

module.exports = WordAnalysis;
