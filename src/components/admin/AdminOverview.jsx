import {
  Inbox,
  Sparkles,
  Heart,
  Server,
  ArrowUpRight,
  Clock,
  Phone,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

export default function AdminOverview({
  inquiries,
  showcases,
  backendConfig,
  onNavigate
}) {
  const newInquiries = inquiries.filter(i => i.status === 'new');
  const confirmed = inquiries.filter(i => i.status === 'confirmed');
  const completed = inquiries.filter(i => i.status === 'completed');

  // Occasion breakdown
  const occasionStats = {
    WEDDINGS: inquiries.filter(i => i.occasion === 'WEDDINGS').length,
    ENGAGEMENTS: inquiries.filter(i => i.occasion === 'ENGAGEMENTS').length,
    CONTRACTS: inquiries.filter(i => i.occasion === 'CONTRACTS').length,
    CELEBRATIONS: inquiries.filter(i => i.occasion === 'CELEBRATIONS').length
  };

  return (
    <div className="admin-overview-grid">
      {/* Top Metric Cards */}
      <div className="overview-kpi-row">
        <div className="kpi-card highlight">
          <div className="kpi-header">
            <span className="kpi-label">Active Inquiries</span>
            <div className="kpi-icon-wrap"><Inbox size={18}/></div>
          </div>
          <div className="kpi-value-row">
            <span className="kpi-number">{inquiries.length}</span>
            {newInquiries.length > 0 && (
              <span className="kpi-badge pulse">{newInquiries.length} Action Needed</span>
            )}
          </div>
          <p className="kpi-subtext">Requests from Aden & Khormaksar clients</p>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-label">Confirmed Celebrations</span>
            <div className="kpi-icon-wrap"><Heart size={18}/></div>
          </div>
          <div className="kpi-value-row">
            <span className="kpi-number">{confirmed.length}</span>
            <span className="kpi-badge neutral">{completed.length} Completed</span>
          </div>
          <p className="kpi-subtext">Scheduled wedding & ring styling setups</p>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <span className="kpi-label">Live Showcases</span>
            <div className="kpi-icon-wrap"><Sparkles size={18}/></div>
          </div>
          <div className="kpi-value-row">
            <span className="kpi-number">{showcases.length}</span>
            <span className="kpi-badge success">Published</span>
          </div>
          <p className="kpi-subtext">Designs featured on public storefront</p>
        </div>

        <div className="kpi-card backend-kpi">
          <div className="kpi-header">
            <span className="kpi-label">Backend Integration</span>
            <div className="kpi-icon-wrap"><Server size={18}/></div>
          </div>
          <div className="kpi-value-row">
            <span className={`kpi-mode-pill ${backendConfig.mode}`}>
              {backendConfig.mode === 'live' ? 'LIVE BACKEND' : 'MOCK ENGINE'}
            </span>
          </div>
          <p className="kpi-subtext">
            {backendConfig.mode === 'live' ? backendConfig.apiBaseUrl : 'Ready for backend collaborator handover'}
          </p>
        </div>
      </div>

      {/* Main Content Split: Recent Inquiries + Occasion Breakdown */}
      <div className="overview-split-row">
        {/* Recent Inquiries Panel */}
        <div className="admin-panel inquiries-preview-panel">
          <div className="panel-header">
            <div>
              <h3>Recent Client Inquiries</h3>
              <p>Submitted via storefront consultation request form</p>
            </div>
            <button className="text-link" onClick={() => onNavigate('inquiries')}>
              View all ({inquiries.length}) <span>↗</span>
            </button>
          </div>

          <div className="recent-inquiries-list">
            {inquiries.slice(0, 4).map(item => (
              <div key={item.id} className="recent-inquiry-item" onClick={() => onNavigate('inquiries')}>
                <div className="inquiry-item-top">
                  <div className="inquiry-name-wrap">
                    <h4>{item.name}</h4>
                    <span className="inquiry-meta-loc">{item.location}</span>
                  </div>
                  <span className={`status-badge ${item.status}`}>
                    {item.status.toUpperCase()}
                  </span>
                </div>
                <p className="inquiry-item-notes">{item.notes}</p>
                <div className="inquiry-item-footer">
                  <span className="inquiry-pill">{item.occasion}</span>
                  <span className="inquiry-date"><Clock size={12}/> {item.date}</span>
                  <span className="inquiry-phone"><Phone size={12}/> {item.phone}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Occasion Breakdown & Quick Actions */}
        <div className="overview-sidebar-col">
          <div className="admin-panel">
            <div className="panel-header">
              <h3>Service Breakdown</h3>
              <small>Client Interest</small>
            </div>
            <div className="occasion-bars-list">
              <div className="occasion-bar-item">
                <div className="occasion-bar-labels">
                  <span>Weddings (زفاف)</span>
                  <strong>{occasionStats.WEDDINGS} requests</strong>
                </div>
                <div className="progress-track">
                  <div className="progress-fill fill-pink" style={{ width: `${(occasionStats.WEDDINGS / Math.max(inquiries.length, 1)) * 100}%` }} />
                </div>
              </div>

              <div className="occasion-bar-item">
                <div className="occasion-bar-labels">
                  <span>Engagements (خطوبة)</span>
                  <strong>{occasionStats.ENGAGEMENTS} requests</strong>
                </div>
                <div className="progress-track">
                  <div className="progress-fill fill-rose" style={{ width: `${(occasionStats.ENGAGEMENTS / Math.max(inquiries.length, 1)) * 100}%` }} />
                </div>
              </div>

              <div className="occasion-bar-item">
                <div className="occasion-bar-labels">
                  <span>Marriage Contracts (عقد قران)</span>
                  <strong>{occasionStats.CONTRACTS} requests</strong>
                </div>
                <div className="progress-track">
                  <div className="progress-fill fill-coral" style={{ width: `${(occasionStats.CONTRACTS / Math.max(inquiries.length, 1)) * 100}%` }} />
                </div>
              </div>

              <div className="occasion-bar-item">
                <div className="occasion-bar-labels">
                  <span>Private Celebrations (حفلات)</span>
                  <strong>{occasionStats.CELEBRATIONS} requests</strong>
                </div>
                <div className="progress-track">
                  <div className="progress-fill fill-blush" style={{ width: `${(occasionStats.CELEBRATIONS / Math.max(inquiries.length, 1)) * 100}%` }} />
                </div>
              </div>
            </div>
          </div>

          <div className="admin-panel developer-callout-panel">
            <div className="dev-callout-content">
              <div className="dev-tag">COLLABORATOR READY</div>
              <h4>Backend Developer Hub</h4>
              <p>Full REST API contracts, JSON schemas, live endpoint tester, and one-click database export for your backend partner.</p>
              <button className="button button-primary button-full" onClick={() => onNavigate('backend')}>
                Open Backend Hub <ArrowUpRight size={16}/>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
