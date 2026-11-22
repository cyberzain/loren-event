import { useState } from 'react';
import { ArrowDown, ArrowUpRight, Sparkles, Mail } from 'lucide-react';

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
import Navbar from './components/Navbar';
import EventCard from './components/EventCard';
import BookingModal from './components/BookingModal';
import { events } from './data/events';

function App() {
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [filter, setFilter] = useState('ALL');
  const categories = ['ALL', 'WEDDINGS', 'ENGAGEMENTS', 'CELEBRATIONS'];
  const visibleEvents = filter === 'ALL' ? events : events.filter(event => event.category === filter);

  return (
    <>
      <Navbar />
      <main>
        <section className="hero section-shell" id="home">
          <div className="hero-orb orb-one"/><div className="hero-orb orb-two"/>
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot"/> THE ART OF CELEBRATION</div>
            <h1>Moments<br/>that <span className="gradient-text">move</span><br/><em>you.</em></h1>
            <p className="hero-description">Bespoke styling and coordination for weddings, engagements, and signature celebrations. Beautifully imagined, thoughtfully made.</p>
            <div className="hero-actions">
              <a href="#events" className="button button-primary">Explore showcases <ArrowUpRight size={17}/></a>
              <a href="#about" className="text-link">Discover Loren <span>↗</span></a>
            </div>
            <div className="hero-note"><span className="note-line"/> WEDDINGS · ENGAGEMENTS · PRIVATE CELEBRATIONS</div>
          </div>
          <div className="hero-visual">
            <div className="hero-image-main">
              <img src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1400&q=90" alt="Romantic luxury wedding ceremony with floral design and fairy lights"/>
              <div className="image-shade"/>
              <div className="image-caption"><span>01 / EVENT DESIGN</span><strong>Feel the magic.</strong></div>
            </div>
            <div className="floating-tag"><Sparkles size={16}/><span>BESPOKE<br/>EVENT DESIGN</span></div>
            <div className="hero-stamp">LOREN<br/><span>DESIGN</span><b>✨</b></div>
          </div>
          <a className="scroll-cue" href="#events"><ArrowDown size={15}/> SCROLL TO EXPLORE</a>
        </section>

        <section className="ticker" aria-label="Loren Event values">
          <div className="ticker-track">{Array.from({length: 4}).map((_, i) => <span key={i}>WEDDINGS <b>✳</b> ENGAGEMENTS <b>✳</b> PRIVATE CELEBRATIONS <b>✳</b> BESPOKE STYLING <b>✳</b></span>)}</div>
        </section>

        <section className="events-section section-shell" id="events">
          <div className="section-heading">
            <div><p className="eyebrow">WHAT'S HAPPENING</p><h2>Find your <em>next</em><br/>great moment.</h2></div>
            <p className="section-intro">From intimate creative meetups to unforgettable live experiences, there's a place for you here.</p>
          </div>
          <div className="filter-row">
            <div className="filter-tabs">{categories.map(category => <button key={category} className={filter === category ? 'filter-tab active' : 'filter-tab'} onClick={() => setFilter(category)}>{category}</button>)}</div>
            <span className="event-count">0{visibleEvents.length} EXPERIENCES</span>
          </div>
          <div className="events-grid">
            {visibleEvents.map(event => <EventCard key={event.id} event={event} onBook={setSelectedEvent}/>)}
          </div>
        </section>

        <section className="manifesto" id="about">
          <div className="manifesto-image"><img src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1400&q=85" alt="Beautifully arranged event dinner"/></div>
          <div className="manifesto-content">
            <p className="eyebrow">A LITTLE ABOUT US</p>
            <h2>Not just events.<br/><em>Experiences</em><br/>worth remembering.</h2>
            <p>At Loren Event, we believe the best things happen when people come together. We're here to make every detail feel intentional, every atmosphere feel alive and every moment feel like yours.</p>
            <a href="#contact" className="text-link">Let's create something <span>↗</span></a>
            <div className="manifesto-number">01 <span>— THE LOREN POINT OF VIEW</span></div>
          </div>
        </section>

        <section className="experience-section section-shell" id="experience">
          <div className="section-heading">
            <div><p className="eyebrow">THE LOREN DIFFERENCE</p><h2>Made with purpose.<br/><em>Remembered</em> forever.</h2></div>
          </div>
          <div className="values-grid">
            <article className="value-card"><span>01</span><div className="value-icon">✳</div><h3>Thoughtful details</h3><p>Every touchpoint is considered, from the first hello to the final goodbye.</p></article>
            <article className="value-card"><span>02</span><div className="value-icon">◌</div><h3>Real connection</h3><p>We create spaces where new ideas spark and meaningful connections grow.</p></article>
            <article className="value-card"><span>03</span><div className="value-icon">↗</div><h3>Fresh perspective</h3><p>Creative concepts and a forward-looking approach to every gathering.</p></article>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-glow"/>
          <div className="contact-inner">
            <p className="eyebrow">HAVE SOMETHING IN MIND?</p>
            <h2>Let's make<br/><em>it happen.</em></h2>
            <p>Have an event to plan, an idea to explore or just want to say hello? We'd love to hear from you.</p>
            <a className="button button-light" href="mailto:hello@lorenevent.com">Start a conversation <ArrowUpRight size={17}/></a>
          </div>
          <div className="contact-side-note">WEDDINGS · ENGAGEMENTS · CELEBRATIONS</div>
        </section>
      </main>

      <footer className="footer section-shell">
        <a className="brand footer-brand" href="#home"><span className="brand-mark">L</span><span>loren<span className="brand-light">event.</span></span></a>
        <span className="footer-copy">© 2026 LOREN EVENT. MADE FOR MOMENTS.</span>
        <div className="social-links"><a href="https://instagram.com" aria-label="Instagram"><Instagram size={17}/></a><a href="https://linkedin.com" aria-label="LinkedIn"><Linkedin size={17}/></a><a href="mailto:hello@lorenevent.com" aria-label="Email"><Mail size={17}/></a></div>
      </footer>
      <BookingModal event={selectedEvent} onClose={() => setSelectedEvent(null)}/>
    </>
  );
}

export default App;