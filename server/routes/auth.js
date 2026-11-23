import express from 'express';
import bcrypt from 'bcryptjs';
import crypto from 'crypto';
import {
  findAdminByEmail,
  updateAdminPassword,
  updateAdminProfile,
  setAdminResetToken,
  findAdminByResetToken
} from '../db.js';
import { generateToken, requireAuth } from '../middleware/auth.js';

export const authRouter = express.Router();

// POST /api/v1/auth/login
authRouter.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    const admin = await findAdminByEmail(email);
    if (!admin) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const isMatch = bcrypt.compareSync(password, admin.password);
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const token = generateToken({
      id: admin.id || admin._id,
      email: admin.email,
      name: admin.name || 'Sarah',
      role: admin.role || 'superadmin'
    });

    res.json({
      success: true,
      message: 'Login successful',
      token,
      user: {
        id: admin.id || admin._id,
        email: admin.email,
        name: admin.name || 'Sarah',
        role: admin.role || 'superadmin'
      }
    });
  } catch (err) {
    console.error('[Auth Error]', err);
    res.status(500).json({ error: 'Server error during authentication', details: err.message });
  }
});

// GET /api/v1/auth/me (Verify session)
authRouter.get('/me', requireAuth, async (req, res) => {
  try {
    const admin = await findAdminByEmail(req.user.email);
    if (!admin) {
      return res.status(404).json({ error: 'Admin account not found' });
    }
    res.json({
      success: true,
      user: {
        id: admin.id || admin._id,
        email: admin.email,
        name: admin.name,
        role: admin.role
      }
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to verify session' });
  }
});

// POST /api/v1/auth/change-password
authRouter.post('/change-password', requireAuth, async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    if (!currentPassword || !newPassword) {
      return res.status(400).json({ error: 'Current and new password are required' });
    }
    if (newPassword.length < 6) {
      return res.status(400).json({ error: 'New password must be at least 6 characters' });
    }

    const admin = await findAdminByEmail(req.user.email);
    if (!admin) {
      return res.status(404).json({ error: 'Admin not found' });
    }

    const isMatch = bcrypt.compareSync(currentPassword, admin.password);
    if (!isMatch) {
      return res.status(400).json({ error: 'Current password is incorrect' });
    }

    const hashed = bcrypt.hashSync(newPassword, 10);
    await updateAdminPassword(req.user.email, hashed);

    res.json({ success: true, message: 'Password updated successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to update password', details: err.message });
  }
});

// POST /api/v1/auth/forgot-password
authRouter.post('/forgot-password', async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ error: 'Email is required' });
    }

    const admin = await findAdminByEmail(email);
    if (!admin) {
      // Return simulated success for security
      return res.json({
        success: true,
        message: 'If an account exists with this email, password reset instructions have been generated.'
      });
    }

    const resetToken = crypto.randomBytes(24).toString('hex');
    const resetExpires = new Date(Date.now() + 3600000); // 1 hour

    await setAdminResetToken(email, resetToken, resetExpires);

    res.json({
      success: true,
      message: 'Password reset token generated successfully.',
      resetToken,
      instructions: 'Use this reset token to change your password via /api/v1/auth/reset-password or contact Sarah.'
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to process forgot password request', details: err.message });
  }
});

// POST /api/v1/auth/reset-password
authRouter.post('/reset-password', async (req, res) => {
  try {
    const { token, newPassword } = req.body;
    if (!token || !newPassword) {
      return res.status(400).json({ error: 'Token and new password are required' });
    }
    if (newPassword.length < 6) {
      return res.status(400).json({ error: 'New password must be at least 6 characters' });
    }

    const admin = await findAdminByResetToken(token);
    if (!admin) {
      return res.status(400).json({ error: 'Invalid or expired password reset token' });
    }

    const hashed = bcrypt.hashSync(newPassword, 10);
    await updateAdminPassword(admin.email, hashed);

    res.json({ success: true, message: 'Password has been reset successfully! You may now login.' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to reset password', details: err.message });
  }
});

// PUT /api/v1/auth/profile
authRouter.put('/profile', requireAuth, async (req, res) => {
  try {
    const { name, email } = req.body;
    const updated = await updateAdminProfile(req.user.email, { name, email });
    if (!updated) {
      return res.status(404).json({ error: 'Admin account not found' });
    }
    res.json({
      success: true,
      message: 'Admin profile updated',
      user: {
        id: updated.id || updated._id,
        email: updated.email,
        name: updated.name,
        role: updated.role
      }
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to update profile', details: err.message });
  }
});
