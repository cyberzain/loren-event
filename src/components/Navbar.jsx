import { useState } from 'react';
import { ArrowUpRight, Menu, X, LayoutDashboard } from 'lucide-react';

function InstagramIcon({ size = 16, ...props }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

const links = [
  ['Showcases', '#events'],
  ['About', '#about'],
  ['Services', '#experience'],
  ['Contact', '#contact']
];

export default function Navbar({ onOpenAdmin }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <a className="brand" href="#home" onClick={() => setOpen(false)}>
        <img src="/logo.png" alt="Loren Event Logo" className="brand-logo-img" />
        <div className="brand-meta">
          <span className="brand-title">loren<span className="brand-light">event.</span></span>
          <span className="brand-subtitle">FOR EVENT DESIGN</span>
        </div>
      </a>
      <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setOpen(!open)}>
        {open ? <X /> : <Menu />}
      </button>
      <nav className={open ? 'nav-links open' : 'nav-links'}>
        {links.map(([label, href]) => (
          <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>
        ))}
        <a className="nav-insta" href="https://www.instagram.com/loren_event/" target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
          <InstagramIcon size={14}/> <span>@loren_event</span>
        </a>
        {onOpenAdmin && (
          <button className="nav-admin-btn" onClick={() => { setOpen(false); onOpenAdmin(); }} title="Open Admin Dashboard">
            <LayoutDashboard size={14} />
            <span>Dashboard</span>
          </button>
        )}
        <a className="nav-cta" href="#contact" onClick={() => setOpen(false)}>Book consultation <ArrowUpRight size={16}/></a>
      </nav>
    </header>
  );
}