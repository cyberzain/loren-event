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
  ChevronRight,
  CheckCircle2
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

  // Customer Review Form State
  const [reviewForm, setReviewForm] = useState({
    clientName: '',
    occasion: 'Wedding',
    quote: '',
    rating: 5
  });
  const [reviewSubmitting, setReviewSubmitting] = useState(false);
  const [reviewFeedback, setReviewFeedback] = useState(null);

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
            services={services}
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

  async function handleReviewSubmit(e) {
    e.preventDefault();
    if (!reviewForm.clientName.trim() || !reviewForm.quote.trim()) return;
    setReviewSubmitting(true);
    setReviewFeedback(null);
    try {
      const payload = {
        clientName: reviewForm.clientName.trim(),
        occasion: reviewForm.occasion,
        quote: reviewForm.quote.trim(),
        rating: Number(reviewForm.rating) || 5,
        date: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
        approved: true
      };
      const res = await apiClient.saveTestimonial(payload);
      const savedReview = res?.testimonial || { ...payload, id: `test-${Date.now()}` };
      setTestimonials(prev => [savedReview, ...(prev || [])]);
      setReviewForm({
        clientName: '',
        occasion: 'Wedding',
        quote: '',
        rating: 5
      });
      setReviewFeedback({
        type: 'success',
        message: 'Thank you for sharing your experience! Your review is now live.'
      });
      refreshData();
    } catch (err) {
      setReviewFeedback({
        type: 'error',
        message: err.message || 'Could not submit review right now. Please try again.'
      });
    } finally {
      setReviewSubmitting(false);
    }
  }

  const activeServices = (services || []).filter(
    srv => srv && srv.published !== false && srv.status !== 'inactive'
  );
  const visibleTestimonials = (testimonials || []).filter(
    t => t && t.approved !== false
  );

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
  const rawAboutImage = siteContent?.aboutImage;
  const aboutImage = (!rawAboutImage || rawAboutImage.includes('photo-1511795409834')) ? '/about-stage.jpg' : rawAboutImage;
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
              title="Loren Event · Showcases"
              aria-label="Explore Loren Event Showcases"
            >
              <img src="/logo.png" alt="Loren Event Logo" className="hero-stamp-logo" />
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
            <img src={aboutImage} alt="Illuminated golden floral wedding stage arch at sunset by Loren Event"/>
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
              <p className="eyebrow">SERVICES · باقات وخدمات لورين</p>
              <h2>Every detail intentional.<br/><em>Every moment</em> unforgettable.</h2>
            </div>
            <p className="section-intro">Curated floral artistry, stage styling, and bespoke design packages tailored for weddings, engagements, and celebrations.</p>
          </div>
          {activeServices.length === 0 ? (
            <div className="services-storefront-empty">
              <Sparkles size={28} />
              <h3>Bespoke Services Coming Soon</h3>
              <p>Our curated event styling packages are being updated. Please contact us or inquire directly for custom wedding and celebration styling.</p>
            </div>
          ) : (
            <div className="services-storefront-grid">
              {activeServices.map((srv, idx) => (
                <article key={srv.id || idx} className="service-storefront-card">
                  {srv.image ? (
                    <div className="service-storefront-media">
                      <img src={srv.image} alt={srv.title} />
                      {srv.category && <span className="service-storefront-cat">{srv.category}</span>}
                    </div>
                  ) : (
                    <div className="service-storefront-top">
                      <span className="service-storefront-icon">{srv.icon || '✨'}</span>
                      {srv.category && <span className="service-storefront-cat">{srv.category}</span>}
                    </div>
                  )}
                  <div className="service-storefront-body">
                    <div className="service-storefront-meta">
                      <span>0{idx + 1}</span>
                      {srv.image && srv.icon && <span className="service-inline-icon">{srv.icon}</span>}
                    </div>
                    <h3>{srv.title}</h3>
                    {srv.arabicTitle && <p className="arabic-sub-front">{srv.arabicTitle}</p>}
                    <p className="service-storefront-desc">{srv.description}</p>
                    {srv.price && (
                      <div className="service-storefront-footer">
                        <span className="service-price-label">Starting from</span>
                        <strong className="service-price-value">{srv.price}</strong>
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* CLIENT TESTIMONIALS & CUSTOMER REVIEW SUBMISSION */}
        <section className="testimonials-section section-shell" id="testimonials">
          <div className="section-heading">
            <div>
              <p className="eyebrow">CLIENT LOVE · آراء عملائنا</p>
              <h2>Words from our <em>cherished</em> clients.</h2>
            </div>
            <p className="section-intro">Authentic stories and reflections shared by couples, families, and hosts styled by Loren Event.</p>
          </div>

          {visibleTestimonials.length > 0 ? (
            <div className="testimonials-storefront-grid">
              {visibleTestimonials.map(t => (
                <article key={t.id} className="storefront-testimonial-card">
                  <div className="testimonial-card-top">
                    <div className="stars-row" aria-label={`Rated ${t.rating || 5} out of 5 stars`}>
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          size={14}
                          fill={i < (t.rating || 5) ? '#D5B582' : 'none'}
                          stroke={i < (t.rating || 5) ? '#D5B582' : '#E78BA6'}
                        />
                      ))}
                    </div>
                    <Quote size={18} className="testimonial-quote-mark" />
                  </div>
                  <p className="testimonial-text">"{t.quote}"</p>
                  <div className="testimonial-author">
                    <strong>{t.clientName}</strong>
                    <span>{t.occasion}{t.date ? ` · ${t.date}` : ''}</span>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="testimonials-storefront-empty">
              <Quote size={26} />
              <p>Be the first to share your Loren Event celebration experience below.</p>
            </div>
          )}

          {/* Share Your Experience / Leave a Review Form */}
          <div className="review-submission-card">
            <div className="review-submission-header">
              <p className="eyebrow"><Sparkles size={13} /> SHARE YOUR EXPERIENCE · شاركنا تجربتك</p>
              <h3>Leave a Review</h3>
              <p>Did we style your wedding, engagement, birthday, or special celebration? Tell us about your experience.</p>
            </div>

            {reviewFeedback && (
              <div className={`review-submit-alert ${reviewFeedback.type}`}>
                <CheckCircle2 size={16} />
                <span>{reviewFeedback.message}</span>
              </div>
            )}

            <form onSubmit={handleReviewSubmit} className="booking-form review-submission-form">
              <div className="form-row-2">
                <label>
                  Your Name *
                  <input
                    required
                    value={reviewForm.clientName}
                    onChange={e => setReviewForm({ ...reviewForm, clientName: e.target.value })}
                    placeholder="e.g. Fatima Al-Saadi"
                    disabled={reviewSubmitting}
                  />
                </label>
                <label>
                  Event Type *
                  <select
                    value={reviewForm.occasion}
                    onChange={e => setReviewForm({ ...reviewForm, occasion: e.target.value })}
                    disabled={reviewSubmitting}
                  >
                    <option value="Wedding">Wedding</option>
                    <option value="Engagement">Engagement</option>
                    <option value="Marriage Contract">Marriage Contract</option>
                    <option value="Birthday">Birthday</option>
                    <option value="Banquet">Banquet</option>
                    <option value="Private Celebration">Private Celebration</option>
                  </select>
                </label>
              </div>

              <div className="review-rating-field">
                <span className="review-field-label">Star Rating *</span>
                <div className="star-rating-picker" role="radiogroup" aria-label="Star rating">
                  {[1, 2, 3, 4, 5].map(starValue => (
                    <button
                      key={starValue}
                      type="button"
                      className={`star-pick-btn ${reviewForm.rating >= starValue ? 'active' : ''}`}
                      onClick={() => setReviewForm({ ...reviewForm, rating: starValue })}
                      aria-label={`${starValue} ${starValue === 1 ? 'star' : 'stars'}`}
                      aria-checked={reviewForm.rating === starValue}
                      role="radio"
                      disabled={reviewSubmitting}
                    >
                      <Star
                        size={20}
                        fill={reviewForm.rating >= starValue ? '#D5B582' : 'none'}
                        stroke={reviewForm.rating >= starValue ? '#D5B582' : '#E78BA6'}
                      />
                    </button>
                  ))}
                  <span className="star-rating-caption">{reviewForm.rating} / 5 Stars</span>
                </div>
              </div>

              <label>
                Your Review / Message *
                <textarea
                  rows={4}
                  required
                  value={reviewForm.quote}
                  onChange={e => setReviewForm({ ...reviewForm, quote: e.target.value })}
                  placeholder="Share what you loved about the floral design, stage setup, lighting, and coordination..."
                  disabled={reviewSubmitting}
                />
              </label>

              <div className="review-submit-actions">
                <button type="submit" className="button button-primary" disabled={reviewSubmitting}>
                  {reviewSubmitting ? 'Submitting Review...' : 'Submit Review'} <ArrowUpRight size={16} />
                </button>
              </div>
            </form>
          </div>
        </section>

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
            <span className="footer-copy">© 2026 LOREN EVENT DESIGN (LOREN_EVENT ✨🦋) · YEMEN, KHORMAKSAR</span>
            <span className="footer-credits">
   Designed & Developed by <a href="https://instagram.com/cyber_zain_" target="_blank" rel="noopener noreferrer" className="dev-credit-link">cyber_zain_</a> &amp; <a href="https://instagram.com/sa_.dev" target="_blank" rel="noopener noreferrer" className="dev-credit-link">sa_.dev</a>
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
       <a
  href={studioSettings?.facebookUrl || 'https://m.facebook.com/khadija.khaled.836656/?mibextid=wwXIfr&mibextid=wwXIfr'}
  target="_blank"
  rel="noopener noreferrer"
  aria-label="Loren Event on Facebook"
>
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
</a>
<a href={`mailto:${contactEmail}`} aria-label="Email inquiry">
  <Mail size={18} />
</a>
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
