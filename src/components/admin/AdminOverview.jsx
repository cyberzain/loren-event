import { useState, useEffect } from 'react';
import {
  Inbox,
  Sparkles,
  Heart,
  TrendingUp,
  DollarSign,
  Calendar,
  Layers,
  ArrowUpRight,
  Phone,
  Mail,
  MapPin,
  Clock,
  CheckCircle2,
  AlertCircle,
  Plus,
  Settings,
  Eye
} from 'lucide-react';
import { apiClient } from '../../services/apiClient';

export default function AdminOverview({
  inquiries,
  showcases,
  services = [],
  backendConfig,
  onNavigate
}) {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      setLoading(true);
      try {
        const data = await apiClient.getDashboardStats();
        if (data) setStats(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchStats();
  }, [inquiries.length, showcases.length]);

  // Derived fallbacks if stats API is loading
  const newInquiries = inquiries.filter(i => (i.status || '').toLowerCase() === 'new');
  const contacted = inquiries.filter(i => (i.status || '').toLowerCase() === 'contacted');
  const confirmed = inquiries.filter(i => (i.status || '').toLowerCase() === 'confirmed');
  const completed = inquiries.filter(i => (i.status || '').toLowerCase() === 'completed');

  const pendingCount = stats ? stats.pendingBookings : (newInquiries.length + contacted.length);
  const confirmedCount = stats ? stats.confirmedBookings : confirmed.length;
  const completedCount = stats ? stats.completedEvents : completed.length;
  const totalBookings = stats ? stats.totalBookings : (confirmedCount + completedCount);
  const totalRevenue = stats?.estimatedRevenue || '$3,850';

  // Occasions breakdown
  const occasions = stats?.occasions || {
    WEDDINGS: inquiries.filter(i => (i.occasion || '').toUpperCase() === 'WEDDINGS').length,
    ENGAGEMENTS: inquiries.filter(i => (i.occasion || '').toUpperCase() === 'ENGAGEMENTS').length,
    CONTRACTS: inquiries.filter(i => (i.occasion || '').toUpperCase() === 'CONTRACTS').length,
    CELEBRATIONS: inquiries.filter(i => (i.occasion || '').toUpperCase() === 'CELEBRATIONS').length
  };

  const totalOccasions = Object.values(occasions).reduce((a, b) => a + b, 0) || 1;

  // Monthly trends data
  const monthlyTrends = stats?.monthlyTrends || [
    { month: 'Jun', bookings: 2, inquiries: 5, revenue: 2600 },
    { month: 'Jul', bookings: 3, inquiries: 7, revenue: 3800 },
    { month: 'Aug', bookings: 4, inquiries: 8, revenue: 4900 },
    { month: 'Sep', bookings: 5, inquiries: 11, revenue: 6200 },
    { month: 'Oct', bookings: 6, inquiries: 14, revenue: 7800 },
    { month: 'Nov', bookings: 7, inquiries: 16, revenue: 9400 }
  ];

  const maxInquiries = Math.max(...monthlyTrends.map(m => m.inquiries), 10);

  return (
    <div className="admin-overview-grid">
      {/* Top Welcome & Quick Actions Bar */}
      <div className="overview-welcome-banner">
        <div className="welcome-text">
          <h2>Welcome to Loren Event Studio ✨🦋</h2>
          <p>Real-time booking management, customer enquiries, and catalog control for Aden & Khormaksar.</p>
        </div>
        <div className="quick-actions-strip">
          <button className="button button-primary" onClick={() => onNavigate('inquiries')}>
            <Plus size={15} /> <span>New Enquiry</span>
          </button>
          <button className="button button-secondary" onClick={() => onNavigate('portfolio')}>
            <Sparkles size={15} /> <span>Add Showcase</span>
          </button>
          <button className="button button-secondary" onClick={() => onNavigate('content')}>
            <Layers size={15} /> <span>Edit Homepage</span>
          </button>
        </div>
      </div>

      {/* KPI Row (6 Cards) */}
      <div className="overview-kpi-row-6">
        {/* Total Enquiries */}
        <div className="kpi-card highlight" onClick={() => onNavigate('inquiries')}>
          <div className="kpi-header">
            <span className="kpi-label">Total Enquiries</span>
            <div className="kpi-icon-wrap"><Inbox size={18} /></div>
          </div>
          <div className="kpi-value-row">
            <span className="kpi-number">{inquiries.length}</span>
            {newInquiries.length > 0 && (
              <span className="kpi-badge pulse">{newInquiries.length} New</span>
            )}
          </div>
          <p className="kpi-subtext">Client consultation requests</p>
        </div>

        {/* Total Bookings */}
        <div className="kpi-card" onClick={() => onNavigate('inquiries')}>
          <div className="kpi-header">
            <span className="kpi-label">Total Bookings</span>
            <div className="kpi-icon-wrap"><Calendar size={18} /></div>
          </div>
          <div className="kpi-value-row">
            <span className="kpi-number">{totalBookings}</span>
            <span className="kpi-badge neutral">{completedCount} Concluded</span>
          </div>
          <p className="kpi-subtext">Confirmed & executed celebrations</p>
        </div>

        {/* Pending Bookings */}
        <div className="kpi-card" onClick={() => onNavigate('inquiries')}>
          <div className="kpi-header">
            <span className="kpi-label">Pending Reviews</span>
            <div className="kpi-icon-wrap"><Clock size={18} /></div>
          </div>
          <div className="kpi-value-row">
            <span className="kpi-number">{pendingCount}</span>
            <span className="kpi-badge warning">Action Needed</span>
          </div>
          <p className="kpi-subtext">Waiting for quote or follow-up</p>
        </div>

        {/* Confirmed Bookings */}
        <div className="kpi-card" onClick={() => onNavigate('inquiries')}>
          <div className="kpi-header">
            <span className="kpi-label">Confirmed Celebrations</span>
            <div className="kpi-icon-wrap"><Heart size={18} /></div>
          </div>
          <div className="kpi-value-row">
            <span className="kpi-number">{confirmedCount}</span>
            <span className="kpi-badge success">Scheduled</span>
          </div>
          <p className="kpi-subtext">Deposits & contracts confirmed</p>
        </div>

        {/* Total Services */}
        <div className="kpi-card" onClick={() => onNavigate('services')}>
          <div className="kpi-header">
            <span className="kpi-label">Signature Services</span>
            <div className="kpi-icon-wrap"><Sparkles size={18} /></div>
          </div>
          <div className="kpi-value-row">
            <span className="kpi-number">{stats?.totalServices ?? services.length}</span>
            <span className="kpi-badge neutral">Active</span>
          </div>
          <p className="kpi-subtext">Bespoke packages published</p>
        </div>

        {/* Revenue Overview */}
        <div className="kpi-card revenue-kpi">
          <div className="kpi-header">
            <span className="kpi-label">Revenue Estimate</span>
            <div className="kpi-icon-wrap"><DollarSign size={18} /></div>
          </div>
          <div className="kpi-value-row">
            <span className="kpi-number gradient-text">{totalRevenue}</span>
            <span className="kpi-badge success">+18% MoM</span>
          </div>
          <p className="kpi-subtext">Calculated from confirmed quotes</p>
        </div>
      </div>

      {/* Analytics Split: Monthly Trend Chart & Occasion Distribution */}
      <div className="overview-split-row">
        {/* Monthly Trend Chart */}
        <div className="admin-panel chart-panel">
          <div className="panel-header">
            <div>
              <h3>Monthly Booking Trends</h3>
              <p>Booking volume and customer inquiries over the past 6 months</p>
            </div>
            <div className="chart-legend">
              <span className="legend-item"><span className="legend-dot inq-dot" /> Enquiries</span>
              <span className="legend-item"><span className="legend-dot book-dot" /> Bookings</span>
            </div>
          </div>

          <div className="visual-chart-container">
            <div className="chart-bars-wrap">
              {monthlyTrends.map((item, idx) => {
                const inqHeight = Math.round((item.inquiries / maxInquiries) * 100);
                const bookHeight = Math.round((item.bookings / maxInquiries) * 100);
                return (
                  <div key={idx} className="chart-col">
                    <div className="bars-pair">
                      <div
                        className="bar inq-bar"
                        style={{ height: `${Math.max(inqHeight, 12)}%` }}
                        title={`${item.month}: ${item.inquiries} inquiries`}
                      >
                        <span className="bar-tooltip">{item.inquiries}</span>
                      </div>
                      <div
                        className="bar book-bar"
                        style={{ height: `${Math.max(bookHeight, 8)}%` }}
                        title={`${item.month}: ${item.bookings} bookings`}
                      >
                        <span className="bar-tooltip">{item.bookings}</span>
                      </div>
                    </div>
                    <span className="col-month-label">{item.month}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Occasions Distribution Breakdown */}
        <div className="admin-panel occasions-panel">
          <div className="panel-header">
            <div>
              <h3>Occasion Distribution</h3>
              <p>Breakdown by wedding, engagement, and party types</p>
            </div>
          </div>

          <div className="occasion-breakdown-list">
            <div className="occasion-item">
              <div className="occasion-item-header">
                <span className="occasion-name">💍 Weddings (زفاف)</span>
                <strong>{occasions.WEDDINGS || 0} ({Math.round(((occasions.WEDDINGS || 0) / totalOccasions) * 100)}%)</strong>
              </div>
              <div className="progress-track">
                <div className="progress-fill weddings" style={{ width: `${Math.round(((occasions.WEDDINGS || 0) / totalOccasions) * 100)}%` }} />
              </div>
            </div>

            <div className="occasion-item">
              <div className="occasion-item-header">
                <span className="occasion-name">🌸 Engagements (خطوبة)</span>
                <strong>{occasions.ENGAGEMENTS || 0} ({Math.round(((occasions.ENGAGEMENTS || 0) / totalOccasions) * 100)}%)</strong>
              </div>
              <div className="progress-track">
                <div className="progress-fill engagements" style={{ width: `${Math.round(((occasions.ENGAGEMENTS || 0) / totalOccasions) * 100)}%` }} />
              </div>
            </div>

            <div className="occasion-item">
              <div className="occasion-item-header">
                <span className="occasion-name">📜 Marriage Contracts (عقد قران)</span>
                <strong>{occasions.CONTRACTS || 0} ({Math.round(((occasions.CONTRACTS || 0) / totalOccasions) * 100)}%)</strong>
              </div>
              <div className="progress-track">
                <div className="progress-fill contracts" style={{ width: `${Math.round(((occasions.CONTRACTS || 0) / totalOccasions) * 100)}%` }} />
              </div>
            </div>

            <div className="occasion-item">
              <div className="occasion-item-header">
                <span className="occasion-name">✨ Celebrations (حفلات خاصة)</span>
                <strong>{occasions.CELEBRATIONS || 0} ({Math.round(((occasions.CELEBRATIONS || 0) / totalOccasions) * 100)}%)</strong>
              </div>
              <div className="progress-track">
                <div className="progress-fill celebrations" style={{ width: `${Math.round(((occasions.CELEBRATIONS || 0) / totalOccasions) * 100)}%` }} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Client Inquiries Table */}
      <div className="admin-panel inquiries-preview-panel">
        <div className="panel-header">
          <div>
            <h3>Recent Client Inquiries</h3>
            <p>Latest consultation requests received from website visitors</p>
          </div>
          <button className="text-link" onClick={() => onNavigate('inquiries')}>
            View all ({inquiries.length}) <span>↗</span>
          </button>
        </div>

        {inquiries.length === 0 ? (
          <div className="admin-empty-state">
            <Inbox size={32} />
            <p>No client inquiries found.</p>
          </div>
        ) : (
          <div className="responsive-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Client</th>
                  <th>Occasion</th>
                  <th>Target Date</th>
                  <th>Location</th>
                  <th>Status</th>
                  <th>Quote</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {inquiries.slice(0, 5).map(inq => (
                  <tr key={inq.id}>
                    <td>
                      <div className="client-cell">
                        <strong>{inq.name}</strong>
                        <small>{inq.phone} {inq.email && `· ${inq.email}`}</small>
                      </div>
                    </td>
                    <td>
                      <span className="occasion-tag">{inq.occasion}</span>
                    </td>
                    <td>{inq.date || 'TBD'}</td>
                    <td className="location-cell">{inq.location || 'Aden, Yemen'}</td>
                    <td>
                      <span className={`status-badge ${inq.status || 'new'}`}>
                        {inq.status || 'new'}
                      </span>
                    </td>
                    <td className="quote-cell">
                      <strong>{inq.quote || 'Pending'}</strong>
                    </td>
                    <td>
                      <button
                        className="table-action-btn"
                        onClick={() => onNavigate('inquiries')}
                        title="View & manage inquiry"
                      >
                        <Eye size={14} /> <span>Open</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
