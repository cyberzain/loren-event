import { useState, useEffect } from 'react';
import {
  LayoutDashboard,
  Inbox,
  Sparkles,
  Server,
  Settings,
  ExternalLink,
  Menu,
  X,
  Radio
} from 'lucide-react';
import { getInquiries, getBackendConfig } from '../../services/storage';

export default function AdminLayout({
  activeTab,
  onTabChange,
  onExitAdmin,
  children
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [newCount, setNewCount] = useState(0);
  const [config, setConfig] = useState(getBackendConfig());
  const [timeStr, setTimeStr] = useState('');

  useEffect(() => {
    function updateStats() {
      const list = getInquiries();
      const count = list.filter(i => i.status === 'new').length;
      setNewCount(count);
      setConfig(getBackendConfig());
    }
    updateStats();
    const interval = setInterval(updateStats, 2000);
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
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'inquiries', label: 'Client Inquiries', icon: Inbox, badge: newCount > 0 ? `${newCount} New` : null },
    { id: 'portfolio', label: 'Portfolio Showcases', icon: Sparkles },
    { id: 'backend', label: 'Backend & API Hub', icon: Server, tag: config.mode === 'live' ? 'LIVE' : 'MOCK' },
    { id: 'settings', label: 'Studio Settings', icon: Settings }
  ];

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
            <X size={18}/>
          </button>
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
            <ExternalLink size={15}/>
          </button>
        </div>
      </aside>

      {/* Main Admin Area */}
      <div className="admin-main">
        <header className="admin-header">
          <div className="admin-header-left">
            <button className="admin-menu-toggle" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">
              <Menu size={20}/>
            </button>
            <div>
              <h1 className="admin-view-title">
                {activeTab === 'overview' && 'Dashboard Overview'}
                {activeTab === 'inquiries' && 'Client Inquiries & Bookings'}
                {activeTab === 'portfolio' && 'Showcase & Event Catalog'}
                {activeTab === 'backend' && 'Backend Developer Hub'}
                {activeTab === 'settings' && 'Studio & Brand Settings'}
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
              <ExternalLink size={14}/>
            </button>
          </div>
        </header>

        <main className="admin-content-body">
          {children}
        </main>
      </div>
    </div>
  );
}
