import { useState } from 'react';
import {
  Lock,
  Mail,
  Eye,
  EyeOff,
  ArrowRight,
  Sparkles,
  AlertCircle,
  CheckCircle2,
  HelpCircle,
  X,
  ArrowLeft,
  Shield
} from 'lucide-react';
import { apiClient } from '../../services/apiClient';

export default function AdminLogin({ onLoginSuccess, onReturnHome }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  // Forgot password modal state
  const [showForgotModal, setShowForgotModal] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotLoading, setForgotLoading] = useState(false);
  const [forgotStatus, setForgotStatus] = useState(null);
  const [resetToken, setResetToken] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [showResetFields, setShowResetFields] = useState(false);

  async function handleLogin(e) {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (!email || !password) {
      setError('Please provide both your administrator email and password.');
      return;
    }

    setLoading(true);
    try {
      const res = await apiClient.login(email.trim(), password);
      setSuccess('Access granted. Welcome back, ' + (res.user?.name || 'Administrator') + '!');
      setTimeout(() => {
        if (onLoginSuccess) onLoginSuccess(res.user);
      }, 700);
    } catch (err) {
      setError(err.message || 'Authentication failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  }

  function fillDemo() {
    setEmail('admin@lorenevent.com');
    setPassword('admin123');
    setError(null);
  }

  async function handleForgotPasswordSubmit(e) {
    e.preventDefault();
    setForgotStatus(null);
    setForgotLoading(true);
    try {
      const res = await apiClient.forgotPassword(forgotEmail.trim());
      setForgotStatus({
        success: true,
        message: res.message || 'Password reset instructions have been generated.',
        resetToken: res.resetToken
      });
      if (res.resetToken) {
        setResetToken(res.resetToken);
        setShowResetFields(true);
      }
    } catch (err) {
      setForgotStatus({ success: false, message: err.message });
    } finally {
      setForgotLoading(false);
    }
  }

  async function handleResetPasswordSubmit(e) {
    e.preventDefault();
    setForgotStatus(null);
    setForgotLoading(true);
    try {
      const config = apiClient.getConfig();
      const res = await fetch(`${config.apiBaseUrl}/auth/reset-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: resetToken, newPassword })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Reset failed');
      setForgotStatus({ success: true, message: 'Password reset successfully! You can now log in.' });
      setTimeout(() => {
        setShowForgotModal(false);
        setPassword('');
        setShowResetFields(false);
      }, 1500);
    } catch (err) {
      setForgotStatus({ success: false, message: err.message });
    } finally {
      setForgotLoading(false);
    }
  }

  return (
    <div className="admin-login-page">
      {/* Flower bouquet side accent matching Image 4 reference */}
      <div className="login-flower-decor" aria-hidden="true">
        <img src="/hero-bouquet.jpg" alt="" />
      </div>

      {/* Background Ambience Orbs */}
      <div className="login-orb orb-1" />
      <div className="login-orb orb-2" />

      <div className="admin-login-card">
        {/* Top return link */}
        <button className="login-back-link" onClick={onReturnHome}>
          <ArrowLeft size={14} />
          <span>Return to Loren Event</span>
        </button>

        {/* Brand Header */}
        <div className="login-brand-header">
          <div className="login-logo-wrap">
            <img src="/logo.png" alt="Loren Event Logo" className="login-logo-img" />
          </div>
          <h1>loren<span className="brand-light">event.</span></h1>
          <p className="login-subtitle">ADMINISTRATIVE PORTAL | لوحة الإدارة</p>
          <div className="login-badge">
            <Sparkles size={12} />
            <span>Authorized Personnel Only · 10am–12am, Aden</span>
          </div>
        </div>

        {/* Alerts */}
        {error && (
          <div className="login-alert error">
            <AlertCircle size={16} />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="login-alert success">
            <CheckCircle2 size={16} />
            <span>{success}</span>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleLogin} className="login-form">
          <div className="login-field">
            <label htmlFor="admin-email">Admin Email Address</label>
            <div className="input-with-icon">
              <Mail size={16} className="input-icon" />
              <input
                id="admin-email"
                type="email"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="admin@lorenevent.com"
                autoComplete="email"
                disabled={loading}
              />
            </div>
          </div>

          <div className="login-field">
            <div className="field-label-row">
              <label htmlFor="admin-password">Secure Password</label>
              <button
                type="button"
                className="forgot-password-link"
                onClick={() => {
                  setForgotEmail(email || 'admin@lorenevent.com');
                  setShowForgotModal(true);
                }}
              >
                Forgot password?
              </button>
            </div>
            <div className="input-with-icon">
              <Lock size={16} className="input-icon" />
              <input
                id="admin-password"
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••••••"
                autoComplete="current-password"
                disabled={loading}
              />
              <button
                type="button"
                className="password-toggle-btn"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="button button-primary button-full login-submit-btn"
            disabled={loading}
          >
            {loading ? (
              <span className="btn-spinner-wrap">
                <span className="spinner" /> Authenticating...
              </span>
            ) : (
              <>
                <span>Sign In to Dashboard</span>
                <ArrowRight size={16} />
              </>
            )}
          </button>
        </form>

        {/* Quick Demo Helper Pill */}
        <div className="login-demo-helper">
          <button type="button" onClick={fillDemo} className="demo-credentials-pill">
            <Shield size={13} />
            <span>Use Default Credentials (admin@lorenevent.com / admin123)</span>
          </button>
        </div>

        {/* Security Notice Footer */}
        <div className="login-security-notice">
          <Lock size={12} />
          <span>Encrypted 256-bit JWT Session · Protected by Loren Security</span>
        </div>
      </div>

      {/* Forgot Password Modal */}
      {showForgotModal && (
        <div className="modal-backdrop" role="presentation" onMouseDown={e => e.target === e.currentTarget && setShowForgotModal(false)}>
          <div className="booking-modal forgot-password-modal" role="dialog" aria-modal="true">
            <button className="modal-close" onClick={() => setShowForgotModal(false)}><X size={18} /></button>
            <p className="eyebrow">ADMINISTRATOR RECOVERY · استعادة كلمة المرور</p>
            <h2>Reset Admin Access</h2>
            <p>Enter your administrator email to receive or generate a recovery token.</p>

            {forgotStatus && (
              <div className={`login-alert ${forgotStatus.success ? 'success' : 'error'}`}>
                {forgotStatus.success ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
                <span>{forgotStatus.message}</span>
              </div>
            )}

            {!showResetFields ? (
              <form onSubmit={handleForgotPasswordSubmit} className="booking-form">
                <label>
                  Registered Email
                  <input
                    type="email"
                    required
                    value={forgotEmail}
                    onChange={e => setForgotEmail(e.target.value)}
                    placeholder="admin@lorenevent.com"
                  />
                </label>
                <button type="submit" className="button button-primary button-full" disabled={forgotLoading}>
                  {forgotLoading ? 'Verifying...' : 'Generate Reset Token'}
                </button>
              </form>
            ) : (
              <form onSubmit={handleResetPasswordSubmit} className="booking-form">
                <label>
                  Reset Token
                  <input
                    type="text"
                    required
                    value={resetToken}
                    onChange={e => setResetToken(e.target.value)}
                    placeholder="Enter recovery token"
                  />
                </label>
                <label>
                  New Password (min 6 characters)
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={newPassword}
                    onChange={e => setNewPassword(e.target.value)}
                    placeholder="••••••••••••"
                  />
                </label>
                <button type="submit" className="button button-primary button-full" disabled={forgotLoading}>
                  {forgotLoading ? 'Updating...' : 'Set New Password'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
