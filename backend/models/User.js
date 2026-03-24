/**
 * User Model
 * Handles user accounts, authentication, and profile data
 */

const { sequelize, Sequelize } = require('../config/database');
const bcrypt = require('bcryptjs');

const User = sequelize.define('User', {
  id: {
    type: Sequelize.UUID,
    defaultValue: Sequelize.UUIDV4,
    primaryKey: true,
  },
  email: {
    type: Sequelize.STRING(255),
    allowNull: false,
    unique: true,
    validate: {
      isEmail: true,
    },
  },
  password: {
    type: Sequelize.STRING(255),
    allowNull: true, // null for social login users
  },
  phoneNumber: {
    type: Sequelize.STRING(20),
    allowNull: true,
    unique: true,
  },
  fullName: {
    type: Sequelize.STRING(100),
    allowNull: true,
  },
  username: {
    type: Sequelize.STRING(50),
    allowNull: true,
    unique: true,
  },
  avatar: {
    type: Sequelize.STRING(500),
    allowNull: true,
  },
  authProvider: {
    type: Sequelize.ENUM('email', 'google', 'apple', 'facebook'),
    defaultValue: 'email',
  },
  authProviderId: {
    type: Sequelize.STRING(255),
    allowNull: true,
  },
  isEmailVerified: {
    type: Sequelize.BOOLEAN,
    defaultValue: false,
  },
  isPhoneVerified: {
    type: Sequelize.BOOLEAN,
    defaultValue: false,
  },
  role: {
    type: Sequelize.ENUM('user', 'premium', 'admin', 'superadmin'),
    defaultValue: 'user',
  },
  accountStatus: {
    type: Sequelize.ENUM('active', 'suspended', 'deleted', 'pending'),
    defaultValue: 'active',
  },
  lastLoginAt: {
    type: Sequelize.DATE,
    allowNull: true,
  },
  lastLoginIp: {
    type: Sequelize.STRING(45),
    allowNull: true,
  },
  deviceTokens: {
    type: Sequelize.JSON,
    defaultValue: [],
  },
  preferredLanguage: {
    type: Sequelize.STRING(10),
    defaultValue: 'en',
  },
  timezone: {
    type: Sequelize.STRING(50),
    defaultValue: 'UTC',
  },
  country: {
    type: Sequelize.STRING(2),
    allowNull: true,
  },
  city: {
    type: Sequelize.STRING(100),
    allowNull: true,
  },
  latitude: {
    type: Sequelize.FLOAT,
    allowNull: true,
  },
  longitude: {
    type: Sequelize.FLOAT,
    allowNull: true,
  },
  calculationMethod: {
    type: Sequelize.ENUM('MWL', 'ISNA', 'Egypt', 'Makkah', 'Karachi', 'Tehran', 'Jafari'),
    defaultValue: 'MWL',
  },
  premiumExpiresAt: {
    type: Sequelize.DATE,
    allowNull: true,
  },
  stripeCustomerId: {
    type: Sequelize.STRING(255),
    allowNull: true,
  },
  emailVerificationToken: {
    type: Sequelize.STRING(255),
    allowNull: true,
  },
  emailVerificationExpires: {
    type: Sequelize.DATE,
    allowNull: true,
  },
  passwordResetToken: {
    type: Sequelize.STRING(255),
    allowNull: true,
  },
  passwordResetExpires: {
    type: Sequelize.DATE,
    allowNull: true,
  },
  twoFactorSecret: {
    type: Sequelize.STRING(255),
    allowNull: true,
  },
  twoFactorEnabled: {
    type: Sequelize.BOOLEAN,
    defaultValue: false,
  },
  notes: {
    type: Sequelize.TEXT,
    allowNull: true,
  },
}, {
  tableName: 'users',
  timestamps: true,
  paranoid: true, // Soft deletes
  indexes: [
    { fields: ['email'] },
    { fields: ['username'] },
    { fields: ['role'] },
    { fields: ['accountStatus'] },
    { fields: ['authProvider', 'authProviderId'] },
    { fields: ['premiumExpiresAt'] },
  ],
  hooks: {
    beforeCreate: async (user) => {
      if (user.password) {
        user.password = await bcrypt.hash(user.password, 12);
      }
    },
    beforeUpdate: async (user) => {
      if (user.changed('password')) {
        user.password = await bcrypt.hash(user.password, 12);
      }
    },
  },
});

// Instance methods
User.prototype.comparePassword = async function(candidatePassword) {
  if (!this.password) return false;
  return await bcrypt.compare(candidatePassword, this.password);
};

User.prototype.toJSON = function() {
  const values = { ...this.get() };
  delete values.password;
  delete values.twoFactorSecret;
  delete values.emailVerificationToken;
  delete values.passwordResetToken;
  return values;
};

User.prototype.isPremium = function() {
  if (this.role === 'admin' || this.role === 'superadmin') return true;
  if (this.role === 'premium' && this.premiumExpiresAt && new Date(this.premiumExpiresAt) > new Date()) {
    return true;
  }
  return false;
};

module.exports = User;
