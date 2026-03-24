/**
 * Database Configuration
 * Supports PostgreSQL, MySQL, and SQLite
 */

const { Sequelize } = require('sequelize');
const path = require('path');

const NODE_ENV = process.env.NODE_ENV || 'development';

// Database configuration based on environment
const config = {
  development: {
    dialect: process.env.DB_DIALECT || 'sqlite',
    storage: process.env.DB_STORAGE || path.join(__dirname, '../quran_app.db'),
    logging: process.env.DB_LOGGING === 'true' ? console.log : false,
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000,
    },
  },
  test: {
    dialect: 'sqlite',
    storage: ':memory:',
    logging: false,
  },
  production: {
    dialect: process.env.DB_DIALECT || 'postgres',
    host: process.env.DB_HOST,
    port: process.env.DB_PORT || 5432,
    username: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    logging: false,
    pool: {
      max: 20,
      min: 5,
      acquire: 60000,
      idle: 20000,
    },
    dialectOptions: process.env.DB_DIALECT === 'postgres' ? {
      ssl: {
        require: true,
        rejectUnauthorized: false,
      },
    } : undefined,
  },
};

const sequelize = new Sequelize(config[NODE_ENV]);

module.exports = { sequelize, Sequelize };
