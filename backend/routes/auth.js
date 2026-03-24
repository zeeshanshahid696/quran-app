/**
 * Auth Routes
 * User authentication and authorization endpoints
 */

const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const crypto = require('crypto');
const { User, UserSetting } = require('../models');
const { authenticate, generateToken, generateRefreshToken } = require('../middleware/auth');
const { registerValidation, loginValidation } = require('../middleware/validation');

// Register new user
router.post('/register', registerValidation, async (req, res) => {
  try {
    const { email, password, fullName, phoneNumber, authProvider = 'email' } = req.body;

    // Check if user exists
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'Email already registered.',
      });
    }

    // Create user
    const user = await User.create({
      email,
      password,
      fullName,
      phoneNumber,
      authProvider,
    });

    // Create default user settings
    await UserSetting.create({
      userId: user.id,
    });

    // Generate tokens
    const token = generateToken(user);
    const refreshToken = generateRefreshToken(user);

    res.status(201).json({
      success: true,
      message: 'User registered successfully.',
      data: {
        user,
        token,
        refreshToken,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Registration failed.',
      error: error.message,
    });
  }
});

// Login
router.post('/login', loginValidation, async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user
    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials.',
      });
    }

    // Check password
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials.',
      });
    }

    // Update last login
    user.lastLoginAt = new Date();
    user.lastLoginIp = req.ip;
    await user.save();

    // Generate tokens
    const token = generateToken(user);
    const refreshToken = generateRefreshToken(user);

    res.json({
      success: true,
      message: 'Login successful.',
      data: {
        user,
        token,
        refreshToken,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Login failed.',
      error: error.message,
    });
  }
});

// Refresh token
router.post('/refresh', async (req, res) => {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      return res.status(401).json({
        success: false,
        message: 'Refresh token required.',
      });
    }

    const jwt = require('jsonwebtoken');
    const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET || process.env.JWT_SECRET);

    if (decoded.type !== 'refresh') {
      return res.status(401).json({
        success: false,
        message: 'Invalid refresh token.',
      });
    }

    const user = await User.findByPk(decoded.id);
    if (!user || user.accountStatus !== 'active') {
      return res.status(401).json({
        success: false,
        message: 'User not found or inactive.',
      });
    }

    const newToken = generateToken(user);
    const newRefreshToken = generateRefreshToken(user);

    res.json({
      success: true,
      data: {
        token: newToken,
        refreshToken: newRefreshToken,
      },
    });
  } catch (error) {
    res.status(401).json({
      success: false,
      message: 'Invalid refresh token.',
    });
  }
});

// Logout - optional auth (doesn't fail if no token)
router.post('/logout', async (req, res) => {
  try {
    // In a more complex system, you might blacklist the token
    // For now, just return success - client will clear local data
    res.json({
      success: true,
      message: 'Logout successful.',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Logout failed.',
    });
  }
});

// Get current user
router.get('/me', authenticate, async (req, res) => {
  try {
    const user = await User.findByPk(req.userId, {
      include: [{
        model: UserSetting,
        attributes: { exclude: ['id', 'userId', 'createdAt', 'updatedAt'] },
      }],
    });

    res.json({
      success: true,
      data: { user },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to get user.',
    });
  }
});

// Forgot password
router.post('/forgot-password', async (req, res) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({ where: { email } });
    if (!user) {
      // Don't reveal if email exists
      return res.json({
        success: true,
        message: 'If the email exists, a reset link has been sent.',
      });
    }

    // Generate reset token
    const resetToken = crypto.randomBytes(32).toString('hex');
    user.passwordResetToken = crypto.createHash('sha256').update(resetToken).digest('hex');
    user.passwordResetExpires = new Date(Date.now() + 60 * 60 * 1000); // 1 hour
    await user.save();

    // TODO: Send email with reset link
    // For now, return the token (in production, send via email)
    res.json({
      success: true,
      message: 'If the email exists, a reset link has been sent.',
      // Remove this in production:
      debugToken: resetToken,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to process request.',
    });
  }
});

// Reset password
router.post('/reset-password', async (req, res) => {
  try {
    const { token, newPassword } = req.body;

    const hashedToken = crypto.createHash('sha256').update(token).digest('hex');
    const user = await User.findOne({
      where: {
        passwordResetToken: hashedToken,
        passwordResetExpires: { [require('sequelize').Op.gt]: new Date() },
      },
    });

    if (!user) {
      return res.status(400).json({
        success: false,
        message: 'Invalid or expired reset token.',
      });
    }

    user.password = newPassword;
    user.passwordResetToken = null;
    user.passwordResetExpires = null;
    await user.save();

    res.json({
      success: true,
      message: 'Password reset successful.',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to reset password.',
    });
  }
});

// Change password
router.post('/change-password', authenticate, async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    const user = await User.findByPk(req.userId);
    const isMatch = await user.comparePassword(currentPassword);

    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: 'Current password is incorrect.',
      });
    }

    user.password = newPassword;
    await user.save();

    res.json({
      success: true,
      message: 'Password changed successfully.',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to change password.',
    });
  }
});

// Social login (Google, Apple, Facebook)
router.post('/social-login', async (req, res) => {
  try {
    const { provider, token, email, name, providerId } = req.body;

    // Verify token with provider (implementation depends on provider)
    // For now, we'll trust the client (implement proper verification in production)

    let user = await User.findOne({
      where: {
        authProvider: provider,
        authProviderId: providerId,
      },
    });

    if (!user && email) {
      user = await User.findOne({ where: { email } });
      if (user) {
        // Link social account to existing email account
        user.authProvider = provider;
        user.authProviderId = providerId;
        await user.save();
      }
    }

    if (!user) {
      // Create new user
      user = await User.create({
        email,
        fullName: name,
        authProvider: provider,
        authProviderId: providerId,
        isEmailVerified: true,
      });

      await UserSetting.create({
        userId: user.id,
      });
    }

    const accessToken = generateToken(user);
    const refreshToken = generateRefreshToken(user);

    res.json({
      success: true,
      data: {
        user,
        token: accessToken,
        refreshToken,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Social login failed.',
      error: error.message,
    });
  }
});

module.exports = router;
