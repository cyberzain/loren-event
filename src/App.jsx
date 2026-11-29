import { useState, useEffect } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  Sparkles,
  Mail,
  Shield,
  Star,
  Quote,
  LayoutDashboard,
  ChevronRight
} from 'lucide-react';
import Navbar from './components/Navbar';
import EventCard from './components/EventCard';
import BookingModal from './components/BookingModal';
import EventGalleryModal from './components/EventGalleryModal';
import AdminLayout from './components/admin/AdminLayout';
import AdminOverview from './components/admin/AdminOverview';
import InquiriesManager from './components/admin/InquiriesManager';
import PortfolioManager from './components/admin/PortfolioManager';
import ServicesManager from './components/admin/ServicesManager';
import TestimonialsManager from './components/admin/TestimonialsManager';
import HomepageManager from './components/admin/HomepageManager';
import SettingsManager from './components/admin/SettingsManager';
import BackendHub from './components/admin/BackendHub';
import AdminLogin from './components/admin/AdminLogin';
import { apiClient } from './services/apiClient';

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

function getRouteFromLocation() {
  if (typeof window === 'undefined') return 'storefront';
  const path = window.location.pathname.toLowerCase();
  const hash = window.location.hash.toLowerCase();
  const search = window.location.search.toLowerCase();

  const isAdminLogin = path === '/admin/login' ||
    hash === '#/admin/login' ||
    hash === '#admin/login' ||
    search.includes('admin=login');

  const isAdminDashboard = path === '/admin/dashboard' ||
    path === '/admin' ||
    hash === '#/admin/dashboard' ||
    hash === '#admin/dashboard' ||
    hash === '#/admin' ||
    hash === '#admin' ||
    hash === '#dashboard' ||
    search.includes('admin=dashboard') ||
    search.includes('admin=true');

  if (isAdminLogin) return 'admin-login';
  if (isAdminDashboard) {
    return apiClient.getToken() ? 'admin-dashboard' : 'admin-login';
  }
  return 'storefront';
}

export default function App() {
  // Navigation / Routing view: 'storefront' | 'admin-login' | 'admin-dashboard'
  const [currentRoute, setCurrentRoute] = useState(() => getRouteFromLocation());

  const [adminTab, setAdminTab] = useState('overview');
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [galleryEvent, setGalleryEvent] = useState(null);
  const [filter, setFilter] = useState('ALL');

  // Dynamic Data
  const [inquiries, setInquiries] = useState([]);
  const [showcases, setShowcases] = useState([]);
  const [services, setServices] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [siteContent, setSiteContent] = useState(null);
  const [studioSettings, setStudioSettings] = useState(null);
  const [backendConfig, setBackendConfig] = useState(apiClient.getConfig());

  // Route Synchronization Helper
  function navigateTo(route) {
    setCurrentRoute(route);
    if (typeof window !== 'undefined') {
      let targetPath = '/';
      let targetHash = '';
      if (route === 'admin-login') {
        targetPath = '/admin/login';
        targetHash = '#/admin/login';
      } else if (route === 'admin-dashboard') {
        targetPath = '/admin/dashboard';
        targetHash = '#/admin/dashboard';
      }
      try {
        if (window.location.pathname !== targetPath) {
          window.history.pushState({ route }, '', targetPath);
        }
      } catch {
        window.location.hash = targetHash;
      }
    }
  }

  // Listen to browser popstate and hashchange (Back/Forward, links, mobile hash)
  useEffect(() => {
    function handleRouting() {
      setCurrentRoute(getRouteFromLocation());
    }
    window.addEventListener('popstate', handleRouting);
    window.addEventListener('hashchange', handleRouting);
    return () => {
      window.removeEventListener('popstate', handleRouting);
      window.removeEventListener('hashchange', handleRouting);
    };
  }, []);

  async function refreshData() {
    try {
      const [inqs, events, srvs, tests, content, settings] = await Promise.all([
        apiClient.getInquiries(),
        apiClient.getEvents(),
        apiClient.getServices(),
        apiClient.getTestimonials(),
        apiClient.getSiteContent(),
        apiClient.getSettings()
      ]);

      if (inqs) setInquiries(inqs);
      if (events) setShowcases(events);
      if (srvs) setServices(srvs);
      if (tests) setTestimonials(tests);
      if (content) setSiteContent(content);
      if (settings) setStudioSettings(settings);
      setBackendConfig(apiClient.getConfig());
    } catch (err) {
      console.warn('Data sync notice:', err.message);
    }
  }

  useEffect(() => {
    refreshData();
    // Validate session if on dashboard
    if (currentRoute === 'admin-dashboard') {
      if (!apiClient.getToken()) {
        navigateTo('admin-login');
      } else {
        apiClient.getMe().catch(() => navigateTo('admin-login'));
      }
    }
  }, [currentRoute]);

  const categories = ['ALL', 'WEDDINGS', 'ENGAGEMENTS', 'CONTRACTS', 'CELEBRATIONS'];
  const visibleEvents = filter === 'ALL'
    ? showcases
    : showcases.filter(event => (event.category || '').toUpperCase() === filter);

  // ==========================================
  // VIEW 1: DEDICATED ADMIN LOGIN (/admin/login)
  // ==========================================
  if (currentRoute === 'admin-login') {
    return (
      <AdminLogin
        onLoginSuccess={() => {
          navigateTo('admin-dashboard');
        }}
        onReturnHome={() => navigateTo('storefront')}
      />
    );
  }

  // ==========================================
  // VIEW 2: ADMIN DASHBOARD (/admin/dashboard)
  // ==========================================
  if (currentRoute === 'admin-dashboard') {
    return (
      <AdminLayout
        activeTab={adminTab}
        onTabChange={setAdminTab}
        onExitAdmin={() => navigateTo('storefront')}
        onLogout={() => navigateTo('admin-login')}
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
        {adminTab === 'services' && (
          <ServicesManager onRefresh={refreshData} />
        )}
        {adminTab === 'testimonials' && (
          <TestimonialsManager onRefresh={refreshData} />
        )}
        {adminTab === 'content' && (
          <HomepageManager onRefresh={refreshData} />
        )}
        {adminTab === 'settings' && (
          <SettingsManager onRefresh={refreshData} />
        )}
        {adminTab === 'backend' && (
          <BackendHub onRefresh={refreshData} />
        )}
      </AdminLayout>
    );
  }

  // ==========================================
  // VIEW 3: PUBLIC STOREFRONT (100% UNTOUCHED DESIGN)
  // ==========================================
  const rawEyebrow = siteContent?.heroEyebrow || 'YEMEN · KHORMAKSAR';
  const heroEyebrow = rawEyebrow.replace(/\s*[·•-]\s*@SAR[._]H_KH/gi, '').replace(/@SAR[._]H_KH/gi, '').replace(/^📍\s*/, '').trim() || 'YEMEN · KHORMAKSAR';
  const heroTitle = siteContent?.heroTitle ? siteContent.heroTitle.replace(/\.+$/, '') : 'Moments that inspire forever';
  const heroDescription = siteContent?.heroDescription || 'Bespoke styling and design for weddings, engagements, marriage contracts, and private celebrations in Aden, Lovingly imagined and crafted by Sarah.';
  const heroImage = siteContent?.heroImage || '/hero-bouquet.jpg';
  const heroCtaText = siteContent?.heroCtaText || 'View showcases';
  const heroTagline = siteContent?.heroTagline || 'زفاف · خطوبة · عقد قران · حفلات خاصة';

  const aboutEyebrow = siteContent?.aboutEyebrow || 'ABOUT LOREN EVENT · @SAR.H_KH';
  const aboutTitle = siteContent?.aboutTitle || 'Crafted with heart. Styled for your cherished moments.';
  const aboutDescription = siteContent?.aboutDescription || 'Founded by Sarah in Khormaksar, Yemen, Loren Event (Loren _event ✨🦋) brings bespoke artistry to every celebration. Whether you are planning a dream wedding, an intimate engagement ring ceremony, or a lavish banquet, we take pride in every delicate flower, candle, and mirror detail.';
  const aboutImage = siteContent?.aboutImage || 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1400&q=85';
  const aboutNumber = siteContent?.aboutNumber || '32+';
  const aboutNumberLabel = siteContent?.aboutNumberLabel || '— BESPOKE SETUPS IN ADEN & KHORMAKSAR';

  const contactEyebrow = siteContent?.contactEyebrow || 'READY TO CELEBRATE? · تواصل معنا';
  const contactTitle = siteContent?.contactTitle || "Let's design your dream event.";
  const contactDescription = siteContent?.contactDescription || 'Planning a wedding, engagement, or special celebration in Yemen? Message us directly on Instagram or send an inquiry to discuss dates and bespoke styling packages.';

  const instagramUrl = studioSettings?.instagramUrl || 'https://www.instagram.com/loren_event/';
  const contactEmail = studioSettings?.contactEmail || 'hello@lorenevent.com';

  return (
    <>
      <Navbar onOpenAdmin={() => navigateTo(apiClient.getToken() ? 'admin-dashboard' : 'admin-login')} />
      <main>
        {/* HERO SECTION */}
        <section className="hero section-shell" id="home">
          <div className="hero-orb orb-one"/><div className="hero-orb orb-two"/>
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot"/> {heroEyebrow}</div>
            <h1>
              Moments<br/>
              that<br/>
              <span className="hero-inspire">inspire</span><br/>
              <em>forever</em>
            </h1>
            <p className="hero-description">{heroDescription}</p>
            <div className="hero-actions">
              <a href="#events" className="button button-primary">{heroCtaText} <ArrowUpRight size={17}/></a>
              <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="button button-outline-glass">
                Instagram @loren_event <span>↗</span>
              </a>
            </div>
            <div className="hero-note"><span className="note-line"/> {heroTagline}</div>
          </div>
          <div className="hero-visual">
            <div className="hero-image-main">
              <img src={heroImage} alt="Luxury bridal flower bouquet arrangement by Loren Event"/>
              <div className="image-shade"/>
              <div className="image-caption"><span>01 / EVENT DESIGN</span><strong>Feel the romance.</strong></div>
            </div>
            <div className="floating-tag"><Sparkles size={15}/><span>✨ LOREN EVENT<br/>SHOWCASES · 2026</span></div>
            <a
              href="#events"
              className="hero-stamp"
              title="Explore Loren Event Showcases"
              aria-label="Explore Loren Event Showcases"
            >
              <div className="hero-stamp-arrows">
                <ChevronRight size={22} className="stamp-arrow-1" />
                <ChevronRight size={22} className="stamp-arrow-2" />
              </div>
            </a>
          </div>
          <a className="scroll-cue" href="#events"><ArrowDown size={15}/> SCROLL TO EXPLORE</a>
        </section>

        {/* TICKER */}
        <section className="ticker" aria-label="Loren Event services">
          <div className="ticker-track">
            {Array.from({length: 4}).map((_, i) => (
              <span key={i}>
                زفاف · WEDDINGS <b>✳</b> خطوبة · ENGAGEMENTS <b>✳</b> عقد قران · CONTRACTS <b>✳</b> حفلات · CELEBRATIONS <b>✳</b> @LOREN_EVENT <b>✳</b>
              </span>
            ))}
          </div>
        </section>

        {/* PORTFOLIO & SHOWCASES */}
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
            <span className="event-count">{visibleEvents.length < 10 ? `0${visibleEvents.length}` : visibleEvents.length} SHOWCASES</span>
          </div>
          <div className="events-grid">
            {visibleEvents.map(event => (
              <EventCard
                key={event.id}
                event={event}
                onBook={setSelectedEvent}
                onOpenGallery={setGalleryEvent}
              />
            ))}
          </div>
        </section>

        {/* MANIFESTO & ABOUT */}
        <section className="manifesto" id="about">
          <div className="manifesto-image">
            <img src={aboutImage} alt="Beautifully styled celebration dinner"/>
          </div>
          <div className="manifesto-content">
            <p className="eyebrow">{aboutEyebrow}</p>
            <h2>Crafted with heart.<br/><em>Styled</em> for your<br/>cherished moments.</h2>
            <p>{aboutDescription}</p>
            <div className="manifesto-actions">
              <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="button button-primary">
                Follow on Instagram <ArrowUpRight size={17}/>
              </a>
              <a href="#contact" className="text-link">Inquire for your date <span>↗</span></a>
            </div>
            <div className="manifesto-number">{aboutNumber} <span>{aboutNumberLabel}</span></div>
          </div>
        </section>

        {/* SIGNATURE SERVICES / EXPERIENCE */}
        <section className="experience-section section-shell" id="experience">
          <div className="section-heading">
            <div>
              <p className="eyebrow">WHY CHOOSE LOREN EVENT</p>
              <h2>Every detail intentional.<br/><em>Every moment</em> unforgettable.</h2>
            </div>
          </div>
          <div className="values-grid">
            {(services.length > 0 ? services : [
              {
                id: 'srv-1',
                order: 1,
                icon: '✳',
                title: 'Bespoke Ring & Stage Tables',
                description: 'Fluted pedestals, custom velvet ring cases, crystal glassware, and curated jewelry vanity mirrors.'
              },
              {
                id: 'srv-2',
                order: 2,
                icon: '✨',
                title: 'Romantic Atmosphere',
                description: 'Twilight fairy-lit canopies, draped chiffon fabrics, warm candlelight, and fresh rose arrangements.'
              },
              {
                id: 'srv-3',
                order: 3,
                icon: '🦋',
                title: 'Cared For by Sarah',
                description: 'Personalized attention from the initial design consultation to the final magical celebration.'
              }
            ]).map((srv, idx) => (
              <article key={srv.id || idx} className="value-card">
                <span>0{idx + 1}</span>
                <div className="value-icon">{srv.icon || '✨'}</div>
                <h3>{srv.title}</h3>
                {srv.arabicTitle && <p className="arabic-sub-front">{srv.arabicTitle}</p>}
                <p>{srv.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* CLIENT TESTIMONIALS (APPROVED REVIEWS) */}
        {testimonials && testimonials.length > 0 && (
          <section className="testimonials-section section-shell" id="testimonials">
            <div className="section-heading">
              <div>
                <p className="eyebrow">CLIENT LOVE · آراء عميلاتنا في عدن</p>
                <h2>Words from our <em>cherished</em> brides.</h2>
              </div>
            </div>
            <div className="testimonials-storefront-grid">
              {testimonials.map(t => (
                <div key={t.id} className="storefront-testimonial-card">
                  <div className="stars-row">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        size={13}
                        fill={i < (t.rating || 5) ? '#ff8da1' : 'none'}
                        stroke={i < (t.rating || 5) ? '#ff8da1' : '#6b4b59'}
                      />
                    ))}
                  </div>
                  <p className="testimonial-text">"{t.quote}"</p>
                  <div className="testimonial-author">
                    <strong>{t.clientName}</strong>
                    <span>{t.occasion}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* CONTACT & CONSULTATION */}
        <section className="contact-section" id="contact">
          <div className="contact-glow"/>
          <div className="contact-inner">
            <p className="eyebrow">{contactEyebrow}</p>
            <h2>{contactTitle}</h2>
            <p>{contactDescription}</p>
            <div className="contact-actions">
              <a className="button button-light" href={instagramUrl} target="_blank" rel="noopener noreferrer">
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

      {/* FOOTER */}
      <footer className="footer section-shell">
        <a className="brand footer-brand" href="#home">
          <img src="/logo.png" alt="Loren Event Logo" className="brand-logo-img" />
          <div className="brand-meta">
            <span className="brand-title">loren<span className="brand-light">event.</span></span>
            <span className="brand-subtitle">FOR EVENT DESIGN</span>
          </div>
        </a>
        <div className="footer-center">
          <div className="footer-center-content">
            <span className="footer-copy">© 2026 LOREN EVENT DESIGN (LOREN_EVENT ✨🦋) · YEMEN, KHORMAKSAR · BY @SAR.H_KH</span>
            <span className="footer-credits">
              Designed & Developed by <a href="https://instagram.com/cyber_zain_" target="_blank" rel="noopener noreferrer" className="dev-credit-link">cyber_zain_</a>
            </span>
          </div>
          <button
            className="footer-admin-btn"
            onClick={() => navigateTo(apiClient.getToken() ? 'admin-dashboard' : 'admin-login')}
          >
            <Shield size={12}/>
            <span>Admin Portal</span>
          </button>
        </div>
        <div className="social-links">
          <a href={instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Loren Event on Instagram">
            <Instagram size={18}/>
          </a>
          <a href={studioSettings?.facebookUrl || 'https://www.facebook.com'} target="_blank" rel="noopener noreferrer" aria-label="Loren Event on Facebook">
            <Linkedin size={18}/>
          </a>
          <a href={`mailto:${contactEmail}`} aria-label="Email inquiry">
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

      <EventGalleryModal
        event={galleryEvent}
        onClose={() => setGalleryEvent(null)}
        onBook={(ev) => {
          setGalleryEvent(null);
          setSelectedEvent(ev);
        }}
      />
    </>
  );
}