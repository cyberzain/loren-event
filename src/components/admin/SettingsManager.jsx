import { useState, useEffect } from 'react';
import {
  Save,
  Lock,
  User,
  Phone,
  Mail,
  MapPin,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  Bell,
  Share2
} from 'lucide-react';
import { apiClient } from '../../services/apiClient';

function InstagramIcon({ size = 18, ...props }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export default function SettingsManager({ onRefresh }) {
  const [currentUser, setCurrentUser] = useState(apiClient.getCurrentUser());
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [savingSettings, setSavingSettings] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);
  const [notification, setNotification] = useState(null);
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  // Password change state
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  // Profile form state
  const [profileForm, setProfileForm] = useState({
    name: currentUser?.name || 'Sarah',
    email: currentUser?.email || 'admin@lorenevent.com'
  });

  async function loadSettings() {
    setLoading(true);
    try {
      const data = await apiClient.getSettings();
      if (data) setSettings(data);
      const user = await apiClient.getMe();
      if (user) {
        setCurrentUser(user);
        setProfileForm({ name: user.name, email: user.email });
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadSettings();
  }, []);

  function notify(msg, type = 'success') {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 3500);
  }

  function handleSaveSettingsClick(e) {
    e.preventDefault();
    setShowConfirmModal(true);
  }

  async function confirmSaveSettings() {
    setShowConfirmModal(false);
    setSavingSettings(true);
    try {
      await apiClient.updateSettings(settings);
      await apiClient.updateProfile(profileForm);
      notify('Studio settings and admin profile saved successfully!');
      if (onRefresh) onRefresh();
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setSavingSettings(false);
    }
  }

  async function handlePasswordSubmit(e) {
    e.preventDefault();
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      notify('New passwords do not match.', 'error');
      return;
    }
    if (passwordForm.newPassword.length < 6) {
      notify('New password must be at least 6 characters.', 'error');
      return;
    }

    setSavingPassword(true);
    try {
      await apiClient.changePassword(passwordForm.currentPassword, passwordForm.newPassword);
      notify('Admin password updated successfully!');
      setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setSavingPassword(false);
    }
  }

  if (loading) {
    return (
      <div className="admin-loading-state">
        <span className="spinner" />
        <p>Loading studio settings...</p>
      </div>
    );
  }

  return (
    <div className="admin-panel settings-panel-root">
      {notification && (
        <div className={`admin-toast ${notification.type}`}>
          {notification.type === 'success' ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
          <span>{notification.msg}</span>
        </div>
      )}

      <div className="panel-header">
        <div>
          <h3>Studio & Brand Settings</h3>
          <p>Configure administrator credentials, business metadata, and public contact information</p>
        </div>
        <button
          type="button"
          className="button button-primary"
          onClick={handleSaveSettingsClick}
          disabled={savingSettings}
        >
          <Save size={15} />
          <span>{savingSettings ? 'Saving...' : 'Save All Settings'}</span>
        </button>
      </div>

      <div className="settings-sections-layout">
        {/* Section 1: Admin Profile & Credentials */}
        <div className="settings-card">
          <div className="settings-card-header">
            <User size={18} className="settings-icon" />
            <div>
              <h4>Administrator Profile</h4>
              <p>Primary contact and credentials for dashboard management</p>
            </div>
          </div>

          <div className="settings-grid-form">
            <div className="settings-field">
              <label>Lead Designer / Admin Name</label>
              <input
                value={profileForm.name}
                onChange={e => setProfileForm({ ...profileForm, name: e.target.value })}
                placeholder="Sarah (سارة)"
              />
            </div>
            <div className="settings-field">
              <label>Admin Login Email</label>
              <input
                type="email"
                value={profileForm.email}
                onChange={e => setProfileForm({ ...profileForm, email: e.target.value })}
                placeholder="admin@lorenevent.com"
              />
            </div>
          </div>
        </div>

        {/* Section 2: Change Password */}
        <div className="settings-card">
          <div className="settings-card-header">
            <Lock size={18} className="settings-icon" />
            <div>
              <h4>Security & Password Change</h4>
              <p>Protect your account with a strong, secure password</p>
            </div>
          </div>

          <form onSubmit={handlePasswordSubmit} className="settings-password-form">
            <div className="settings-grid-form three-cols">
              <div className="settings-field">
                <label>Current Password</label>
                <input
                  type="password"
                  required
                  value={passwordForm.currentPassword}
                  onChange={e => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
                  placeholder="••••••••••••"
                />
              </div>
              <div className="settings-field">
                <label>New Password (min 6 chars)</label>
                <input
                  type="password"
                  required
                  minLength={6}
                  value={passwordForm.newPassword}
                  onChange={e => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                  placeholder="••••••••••••"
                />
              </div>
              <div className="settings-field">
                <label>Confirm New Password</label>
                <input
                  type="password"
                  required
                  minLength={6}
                  value={passwordForm.confirmPassword}
                  onChange={e => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                  placeholder="••••••••••••"
                />
              </div>
            </div>
            <div className="password-submit-wrap">
              <button type="submit" className="button button-secondary" disabled={savingPassword}>
                <ShieldCheck size={15} />
                <span>{savingPassword ? 'Updating...' : 'Update Password'}</span>
              </button>
            </div>
          </form>
        </div>

        {/* Section 3: Business Information & Contacts */}
        <div className="settings-card">
          <div className="settings-card-header">
            <MapPin size={18} className="settings-icon" />
            <div>
              <h4>Studio Location & Business Details</h4>
              <p>Displayed across public footer, hero, and consultation forms</p>
            </div>
          </div>

          <div className="settings-grid-form">
            <div className="settings-field">
              <label>Brand Name</label>
              <input
                value={settings?.brandName || ''}
                onChange={e => setSettings({ ...settings, brandName: e.target.value })}
                placeholder="Loren Event (Loren _event ✨🦋)"
              />
            </div>
            <div className="settings-field">
              <label>Official Tagline</label>
              <input
                value={settings?.officialTagline || ''}
                onChange={e => setSettings({ ...settings, officialTagline: e.target.value })}
                placeholder="FOR EVENT DESIGN"
              />
            </div>
            <div className="settings-field">
              <label>Studio Location</label>
              <input
                value={settings?.studioLocation || ''}
                onChange={e => setSettings({ ...settings, studioLocation: e.target.value })}
                placeholder="Yemen - Khormaksar, Aden"
              />
            </div>
            <div className="settings-field">
              <label>Public WhatsApp / Phone</label>
              <input
                value={settings?.contactPhone || ''}
                onChange={e => setSettings({ ...settings, contactPhone: e.target.value })}
                placeholder="+967 771 234 567"
              />
            </div>
            <div className="settings-field">
              <label>Public Contact Email</label>
              <input
                type="email"
                value={settings?.contactEmail || ''}
                onChange={e => setSettings({ ...settings, contactEmail: e.target.value })}
                placeholder="hello@lorenevent.com"
              />
            </div>
            <div className="settings-field">
              <label>Services Tagline Summary</label>
              <input
                value={settings?.servicesOffered || ''}
                onChange={e => setSettings({ ...settings, servicesOffered: e.target.value })}
                placeholder="زفاف · خطوبة · عقد قران · حفلات خاصة"
              />
            </div>
          </div>
        </div>

        {/* Section 4: Social Media Channels */}
        <div className="settings-card">
          <div className="settings-card-header">
            <InstagramIcon size={18} className="settings-icon" />
            <div>
              <h4>Social Media & Profiles</h4>
              <p>Connected to navbar, footer, and inquiry redirect links</p>
            </div>
          </div>

          <div className="settings-grid-form">
            <div className="settings-field">
              <label>Instagram URL</label>
              <input
                type="url"
                value={settings?.instagramUrl || ''}
                onChange={e => setSettings({ ...settings, instagramUrl: e.target.value })}
                placeholder="https://www.instagram.com/loren_event/"
              />
            </div>
            <div className="settings-field">
              <label>Facebook URL</label>
              <input
                type="url"
                value={settings?.facebookUrl || ''}
                onChange={e => setSettings({ ...settings, facebookUrl: e.target.value })}
                placeholder="https://www.facebook.com"
              />
            </div>
            <div className="settings-field">
              <label>LinkedIn / Business Profile</label>
              <input
                type="url"
                value={settings?.linkedinUrl || ''}
                onChange={e => setSettings({ ...settings, linkedinUrl: e.target.value })}
                placeholder="https://www.linkedin.com"
              />
            </div>
            <div className="settings-field">
              <label>Enquiry Alert Email (Notification Preferences)</label>
              <input
                type="email"
                value={settings?.notificationEmail || ''}
                onChange={e => setSettings({ ...settings, notificationEmail: e.target.value })}
                placeholder="admin@lorenevent.com"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Confirmation Modal */}
      {showConfirmModal && (
        <div className="modal-backdrop" role="presentation" onMouseDown={() => setShowConfirmModal(false)}>
          <div className="booking-modal confirm-delete-modal" role="dialog">
            <AlertCircle size={44} className="warning-icon" />
            <h2>Save Updated Settings?</h2>
            <p>Are you sure you want to save these changes to your Loren Event business profile and public website?</p>
            <div className="confirm-modal-actions">
              <button className="button button-primary" onClick={confirmSaveSettings}>
                Yes, Save Changes
              </button>
              <button className="button button-secondary" onClick={() => setShowConfirmModal(false)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
