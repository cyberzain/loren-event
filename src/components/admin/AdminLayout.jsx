import { useState, useEffect } from 'react';
import {
  LayoutDashboard,
  Inbox,
  Sparkles,
  Layers,
  Star,
  FileEdit,
  Server,
  Settings,
  ExternalLink,
  Menu,
  X,
  Radio,
  LogOut,
  User,
  Shield
} from 'lucide-react';
import { apiClient } from '../../services/apiClient';

export default function AdminLayout({
  activeTab,
  onTabChange,
  onExitAdmin,
  onLogout,
  children
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [newCount, setNewCount] = useState(0);
  const [config, setConfig] = useState(apiClient.getConfig());
  const [timeStr, setTimeStr] = useState('');
  const [currentUser, setCurrentUser] = useState(apiClient.getCurrentUser());
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  useEffect(() => {
    async function updateCounts() {
      try {
        const inqs = await apiClient.getInquiries();
        const count = (inqs || []).filter(i => (i.status || '').toLowerCase() === 'new').length;
        setNewCount(count);
      } catch (err) {
        console.error(err);
      }
      setConfig(apiClient.getConfig());
      const user = apiClient.getCurrentUser();
      if (user) setCurrentUser(user);
    }

    updateCounts();
    const interval = setInterval(updateCounts, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    function tick() {
      const now = new Date();
      setTimeStr(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    }
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, []);

  const navItems = [
    { id: 'overview', label: 'Dashboard Overview', icon: LayoutDashboard },
    { id: 'inquiries', label: 'Client Enquiries', icon: Inbox, badge: newCount > 0 ? `${newCount} New` : null },
    { id: 'portfolio', label: 'Showcase Gallery', icon: Sparkles },
    { id: 'services', label: 'Services Catalog', icon: Layers },
    { id: 'testimonials', label: 'Client Reviews', icon: Star },
    { id: 'content', label: 'Homepage CMS', icon: FileEdit },
    { id: 'settings', label: 'Studio Settings', icon: Settings },
    { id: 'backend', label: 'Backend API Hub', icon: Server, tag: config.mode === 'live' ? 'LIVE' : 'MOCK' }
  ];

  function handleLogoutClick() {
    setShowLogoutConfirm(true);
  }

  function confirmLogout() {
    setShowLogoutConfirm(false);
    apiClient.logout();
    if (onLogout) onLogout();
  }

  return (
    <div className="admin-shell">
      {/* Sidebar */}
      <aside className={`admin-sidebar ${mobileOpen ? 'open' : ''}`}>
        <div className="admin-brand">
          <div className="admin-brand-logo-wrap">
            <img src="/logo.png" alt="Loren Event Logo" className="admin-logo-img" />
          </div>
          <div className="admin-brand-text">
            <h2>Loren Event</h2>
            <span>ADMIN WORKSPACE</span>
          </div>
          <button className="admin-mobile-close" onClick={() => setMobileOpen(false)} aria-label="Close menu">
            <X size={18} />
          </button>
        </div>

        {/* Administrator Profile Pill */}
        <div className="admin-user-pill">
          <div className="user-avatar-circle">
            <User size={15} />
          </div>
          <div className="user-meta-text">
            <strong>{currentUser?.name || 'Sarah'}</strong>
            <small>{currentUser?.email || 'admin@lorenevent.com'}</small>
          </div>
          <span className="role-tag">{currentUser?.role || 'admin'}</span>
        </div>

        <div className="admin-location-badge">
          <span className="live-dot" />
          <div>
            <strong>Yemen · Khormaksar</strong>
            <small>Lead Designer: @sar.h_kh</small>
          </div>
        </div>

        <nav className="admin-nav">
          {navItems.map(item => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                className={`admin-nav-item ${isActive ? 'active' : ''}`}
                onClick={() => {
                  onTabChange(item.id);
                  setMobileOpen(false);
                }}
              >
                <div className="admin-nav-item-left">
                  <Icon size={17} />
                  <span>{item.label}</span>
                </div>
                {item.badge && <span className="nav-badge pulse">{item.badge}</span>}
                {item.tag && <span className={`nav-mode-tag ${item.tag === 'LIVE' ? 'live' : 'mock'}`}>{item.tag}</span>}
              </button>
            );
          })}
        </nav>

        <div className="admin-sidebar-footer">
          <button className="admin-exit-btn" onClick={onExitAdmin}>
            <span>View Public Website</span>
            <ExternalLink size={15} />
          </button>
          <button className="admin-logout-btn" onClick={handleLogoutClick}>
            <LogOut size={15} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Admin Area */}
      <div className="admin-main">
        <header className="admin-header">
          <div className="admin-header-left">
            <button className="admin-menu-toggle" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">
              <Menu size={20} />
            </button>
            <div>
              <h1 className="admin-view-title">
                {activeTab === 'overview' && 'Dashboard Overview'}
                {activeTab === 'inquiries' && 'Client Enquiries & Bookings'}
                {activeTab === 'portfolio' && 'Showcase & Gallery Events'}
                {activeTab === 'services' && 'Services & Bespoke Packages'}
                {activeTab === 'testimonials' && 'Client Praise & Testimonials'}
                {activeTab === 'content' && 'Homepage Content Management (CMS)'}
                {activeTab === 'settings' && 'Studio & Administrator Settings'}
                {activeTab === 'backend' && 'Backend API Developer Hub'}
              </h1>
              <p className="admin-view-subtitle">Loren Event Management Portal · Khormaksar, Aden</p>
            </div>
          </div>

          <div className="admin-header-right">
            <div className="admin-clock">
              <Radio size={13} className="clock-pulse" />
              <span>Aden Time: <strong>{timeStr || '12:00:00'}</strong></span>
            </div>
            <button className="button button-primary admin-quick-site-btn" onClick={onExitAdmin}>
              <span>Public Storefront</span>
              <ExternalLink size={14} />
            </button>
          </div>
        </header>

        <main className="admin-content-body">
          {children}
        </main>
      </div>

      {/* Logout Confirmation Modal */}
      {showLogoutConfirm && (
        <div className="modal-backdrop" role="presentation" onMouseDown={() => setShowLogoutConfirm(false)}>
          <div className="booking-modal confirm-delete-modal" role="dialog">
            <LogOut size={44} className="warning-icon" />
            <h2>Sign Out from Admin?</h2>
            <p>You will need your email and password to log back into the admin dashboard.</p>
            <div className="confirm-modal-actions">
              <button className="button button-danger" onClick={confirmLogout}>
                Sign Out
              </button>
              <button className="button button-secondary" onClick={() => setShowLogoutConfirm(false)}>
                Stay Logged In
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
