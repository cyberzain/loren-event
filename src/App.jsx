import { useState, useEffect } from 'react';
import { ArrowDown, ArrowUpRight, Sparkles, Mail, Shield, RefreshCw } from 'lucide-react';
import Navbar from './components/Navbar';
import EventCard from './components/EventCard';
import BookingModal from './components/BookingModal';
import AdminLayout from './components/admin/AdminLayout';
import AdminOverview from './components/admin/AdminOverview';
import InquiriesManager from './components/admin/InquiriesManager';
import PortfolioManager from './components/admin/PortfolioManager';
import BackendHub from './components/admin/BackendHub';
import {
  getInquiries,
  getShowcaseEvents,
  getBackendConfig,
  exportDatabaseJson
} from './services/storage';

function Instagram({ size = 17, ...props }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function Linkedin({ size = 17, ...props }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function App() {
  const [view, setView] = useState('storefront'); // 'storefront' | 'admin'
  const [adminTab, setAdminTab] = useState('overview'); // 'overview' | 'inquiries' | 'portfolio' | 'backend' | 'settings'
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [filter, setFilter] = useState('ALL');
  const [inquiries, setInquiries] = useState([]);
  const [showcases, setShowcases] = useState([]);
  const [backendConfig, setBackendConfig] = useState(getBackendConfig());

  function refreshData() {
    setInquiries(getInquiries());
    setShowcases(getShowcaseEvents());
    setBackendConfig(getBackendConfig());
  }

  useEffect(() => {
    refreshData();
  }, []);

  const categories = ['ALL', 'WEDDINGS', 'ENGAGEMENTS', 'CONTRACTS', 'CELEBRATIONS'];
  const visibleEvents = filter === 'ALL'
    ? showcases
    : showcases.filter(event => event.category === filter);

  if (view === 'admin') {
    return (
      <AdminLayout
        activeTab={adminTab}
        onTabChange={setAdminTab}
        onExitAdmin={() => setView('storefront')}
      >
        {adminTab === 'overview' && (
          <AdminOverview
            inquiries={inquiries}
            showcases={showcases}
            backendConfig={backendConfig}
            onNavigate={setAdminTab}
          />
        )}
        {adminTab === 'inquiries' && (
          <InquiriesManager
            inquiries={inquiries}
            onRefresh={refreshData}
          />
        )}
        {adminTab === 'portfolio' && (
          <PortfolioManager
            showcases={showcases}
            onRefresh={refreshData}
          />
        )}
        {adminTab === 'backend' && (
          <BackendHub onRefresh={refreshData} />
        )}
        {adminTab === 'settings' && (
          <div className="admin-panel settings-panel">
            <div className="panel-header">
              <div>
                <h3>Studio & Branding Profile</h3>
                <p>Public metadata for Loren Event on web and social media</p>
              </div>
            </div>

            <div className="settings-grid-form">
              <div className="settings-field">
                <label>Brand Name</label>
                <input readOnly value="Loren Event (Loren _event ✨🦋)" />
              </div>
              <div className="settings-field">
                <label>Official Tagline</label>
                <input readOnly value="FOR EVENT DESIGN" />
              </div>
              <div className="settings-field">
                <label>Founder & Lead Designer</label>
                <input readOnly value="Sarah (@sar.h_kh)" />
              </div>
              <div className="settings-field">
                <label>Studio Location</label>
                <input readOnly value="Yemen - Khormaksar, Aden" />
              </div>
              <div className="settings-field">
                <label>Instagram Profile</label>
                <input readOnly value="https://www.instagram.com/loren_event/" />
              </div>
              <div className="settings-field">
                <label>Services Offered</label>
                <input readOnly value="زفاف · خطوبة · عقد قران · حفلات خاصة" />
              </div>
            </div>

            <div className="settings-danger-box">
              <div>
                <strong>Database Reset & Seed</strong>
                <p>Restore default sample inquiries and showcases from Khormaksar gallery</p>
              </div>
              <button
                className="button button-secondary"
                onClick={() => {
                  if (window.confirm('Reset database to default seed data?')) {
                    localStorage.clear();
                    refreshData();
                  }
                }}
              >
                <RefreshCw size={15}/>
                <span>Reset Local Data</span>
              </button>
            </div>
          </div>
        )}
      </AdminLayout>
    );
  }

  // --- Public Storefront View ---
  return (
    <>
      <Navbar onOpenAdmin={() => setView('admin')} />
      <main>
        <section className="hero section-shell" id="home">
          <div className="hero-orb orb-one"/><div className="hero-orb orb-two"/>
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot"/> 📍 YEMEN · KHORMAKSAR · @SAR.H_KH</div>
            <h1>Moments<br/>that <span className="gradient-text">inspire</span><br/><em>forever.</em></h1>
            <p className="hero-description">Bespoke styling and design for weddings, engagements, marriage contracts, and private celebrations in Aden. Lovingly imagined and crafted by Sarah.</p>
            <div className="hero-actions">
              <a href="#events" className="button button-primary">View showcases <ArrowUpRight size={17}/></a>
              <a href="https://www.instagram.com/loren_event/" target="_blank" rel="noopener noreferrer" className="text-link">
                Instagram @loren_event <span>↗</span>
              </a>
            </div>
            <div className="hero-note"><span className="note-line"/> زفاف · خطوبة · عقد قران · حفلات خاصة</div>
          </div>
          <div className="hero-visual">
            <div className="hero-image-main">
              <img src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1400&q=90" alt="Twilight outdoor wedding canopy by Loren Event"/>
              <div className="image-shade"/>
              <div className="image-caption"><span>01 / EVENT DESIGN</span><strong>Feel the romance.</strong></div>
            </div>
            <div className="floating-tag"><Sparkles size={16}/><span>🦋 LOREN EVENT<br/>KHORMAKSAR · ADEN</span></div>
            <div className="hero-stamp" onClick={() => setView('admin')} title="Loren Event · Open Admin Portal">
              <img src="/logo.png" alt="Loren Event Logo" className="hero-stamp-logo" />
            </div>
          </div>
          <a className="scroll-cue" href="#events"><ArrowDown size={15}/> SCROLL TO EXPLORE</a>
        </section>

        <section className="ticker" aria-label="Loren Event services">
          <div className="ticker-track">
            {Array.from({length: 4}).map((_, i) => (
              <span key={i}>
                زفاف · WEDDINGS <b>✳</b> خطوبة · ENGAGEMENTS <b>✳</b> عقد قران · CONTRACTS <b>✳</b> حفلات · CELEBRATIONS <b>✳</b> @LOREN_EVENT <b>✳</b>
              </span>
            ))}
          </div>
        </section>

        <section className="events-section section-shell" id="events">
          <div className="section-heading">
            <div>
              <p className="eyebrow">PORTFOLIO · تنسيقات لجميع المناسبات</p>
              <h2>Bespoke styling for your <em>special</em> day.</h2>
            </div>
            <p className="section-intro">From romantic engagement tables and jewelry displays to fairy-lit bridal canopies and banquet setups in Khormaksar, Aden.</p>
          </div>
          <div className="filter-row">
            <div className="filter-tabs">
              {categories.map(category => (
                <button
                  key={category}
                  className={filter === category ? 'filter-tab active' : 'filter-tab'}
                  onClick={() => setFilter(category)}
                >
                  {category}
                </button>
              ))}
            </div>
            <span className="event-count">0{visibleEvents.length} SHOWCASES</span>
          </div>
          <div className="events-grid">
            {visibleEvents.map(event => (
              <EventCard key={event.id} event={event} onBook={setSelectedEvent}/>
            ))}
          </div>
        </section>

        <section className="manifesto" id="about">
          <div className="manifesto-image">
            <img src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1400&q=85" alt="Beautifully styled celebration dinner"/>
          </div>
          <div className="manifesto-content">
            <p className="eyebrow">ABOUT LOREN EVENT · @SAR.H_KH</p>
            <h2>Crafted with heart.<br/><em>Styled</em> for your<br/>cherished moments.</h2>
            <p>Founded by Sarah in Khormaksar, Yemen, Loren Event (Loren _event ✨🦋) brings bespoke artistry to every celebration. Whether you are planning a dream wedding, an intimate engagement ring ceremony, or a lavish banquet, we take pride in every delicate flower, candle, and mirror detail.</p>
            <div className="manifesto-actions">
              <a href="https://www.instagram.com/loren_event/" target="_blank" rel="noopener noreferrer" className="button button-primary">
                Follow on Instagram <ArrowUpRight size={17}/>
              </a>
              <a href="#contact" className="text-link">Inquire for your date <span>↗</span></a>
            </div>
            <div className="manifesto-number">32+ <span>— BESPOKE SETUPS IN ADEN & KHORMAKSAR</span></div>
          </div>
        </section>

        <section className="experience-section section-shell" id="experience">
          <div className="section-heading">
            <div>
              <p className="eyebrow">WHY CHOOSE LOREN EVENT</p>
              <h2>Every detail intentional.<br/><em>Every moment</em> unforgettable.</h2>
            </div>
          </div>
          <div className="values-grid">
            <article className="value-card">
              <span>01</span>
              <div className="value-icon">✳</div>
              <h3>Bespoke Ring & Stage Tables</h3>
              <p>Fluted pedestals, custom velvet ring cases, crystal glassware, and curated jewelry vanity mirrors.</p>
            </article>
            <article className="value-card">
              <span>02</span>
              <div className="value-icon">✨</div>
              <h3>Romantic Atmosphere</h3>
              <p>Twilight fairy-lit canopies, draped chiffon fabrics, warm candlelight, and fresh rose arrangements.</p>
            </article>
            <article className="value-card">
              <span>03</span>
              <div className="value-icon">🦋</div>
              <h3>Cared For by Sarah</h3>
              <p>Personalized attention from the initial design consultation to the final magical celebration.</p>
            </article>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-glow"/>
          <div className="contact-inner">
            <p className="eyebrow">READY TO CELEBRATE? · تواصل معنا</p>
            <h2>Let's design<br/><em>your dream event.</em></h2>
            <p>Planning a wedding, engagement, or special celebration in Yemen? Message us directly on Instagram or send an inquiry to discuss dates and bespoke styling packages.</p>
            <div className="contact-actions">
              <a className="button button-light" href="https://www.instagram.com/loren_event/" target="_blank" rel="noopener noreferrer">
                DM on Instagram @loren_event <ArrowUpRight size={17}/>
              </a>
              <button className="button button-primary" onClick={() => setSelectedEvent(showcases[0] || null)}>
                Send inquiry form <ArrowUpRight size={17}/>
              </button>
            </div>
          </div>
          <div className="contact-side-note">📍 YEMEN · KHORMAKSAR · @SAR.H_KH · LOREN EVENT DESIGN</div>
        </section>
      </main>

      <footer className="footer section-shell">
        <a className="brand footer-brand" href="#home">
          <img src="/logo.png" alt="Loren Event Logo" className="brand-logo-img" />
          <div className="brand-meta">
            <span className="brand-title">loren<span className="brand-light">event.</span></span>
            <span className="brand-subtitle">FOR EVENT DESIGN</span>
          </div>
        </a>
        <div className="footer-center">
          <span className="footer-copy">© 2026 LOREN EVENT DESIGN (LOREN_EVENT ✨🦋) · YEMEN, KHORMAKSAR · BY @SAR.H_KH</span>
          <button className="footer-admin-btn" onClick={() => setView('admin')}>
            <Shield size={12}/>
            <span>Admin Portal</span>
          </button>
        </div>
        <div className="social-links">
          <a href="https://www.instagram.com/loren_event/" target="_blank" rel="noopener noreferrer" aria-label="Loren Event on Instagram">
            <Instagram size={18}/>
          </a>
          <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Loren Event on Facebook">
            <Linkedin size={18}/>
          </a>
          <a href="mailto:hello@lorenevent.com" aria-label="Email inquiry">
            <Mail size={18}/>
          </a>
        </div>
      </footer>
      <BookingModal
        event={selectedEvent}
        onClose={() => {
          setSelectedEvent(null);
          refreshData();
        }}
      />
    </>
  );
}

export default App;