import { events as defaultEvents } from '../data/events';

const STORAGE_KEYS = {
  INQUIRIES: 'loren_inquiries',
  EVENTS: 'loren_events',
  SERVICES: 'loren_services',
  TESTIMONIALS: 'loren_testimonials',
  SITE_CONTENT: 'loren_site_content',
  SETTINGS: 'loren_studio_settings',
  ADMIN_PROFILE: 'loren_admin_profile',
  CONFIG: 'loren_backend_config',
};

const INITIAL_INQUIRIES = [
  {
    id: 'inq-101',
    name: 'Fatima Al-Saadi (فاطمة السعدي)',
    phone: '+967 771 234 567',
    occasion: 'WEDDINGS',
    date: 'Jan 15, 2027',
    location: 'Khormaksar Waterfront Hall · Aden',
    notes: 'Twilight bridal canopy setup with cascading blush roses and fairy light pathway. Around 250 guests.',
    status: 'new',
    createdAt: '2026-11-22T19:30:00Z',
    quote: '$1,800'
  },
  {
    id: 'inq-102',
    name: 'Reem and Tariq (ريم وطارق)',
    phone: '+967 733 987 654',
    occasion: 'ENGAGEMENTS',
    date: 'Dec 28, 2026',
    location: 'Private Villa · Khormaksar',
    notes: 'Fluted white ring pedestals, velvet jewelry cases, and blush flower box installations for ring exchange ceremony.',
    status: 'contacted',
    createdAt: '2026-11-21T14:15:00Z',
    quote: '$850'
  },
  {
    id: 'inq-103',
    name: 'Mariam Ba-Obaid (مريم باعبيد)',
    phone: '+967 777 456 789',
    occasion: 'CONTRACTS',
    date: 'Jan 05, 2027',
    location: 'Al-Mansoorah Celebration Suite · Aden',
    notes: 'Royal Katb Ktab ceremony mirror console, tiered celebration cake backdrop, and candelabra lighting.',
    status: 'confirmed',
    createdAt: '2026-11-20T10:00:00Z',
    quote: '$1,200'
  },
  {
    id: 'inq-104',
    name: 'Huda Al-Ahmadi (هدى الأحمدي)',
    phone: '+967 734 555 888',
    occasion: 'CELEBRATIONS',
    date: 'Feb 10, 2027',
    location: 'Gold Mohur Hotel · Crater',
    notes: 'Family anniversary dinner banquet with pastel floral centerpieces and personalized entrance console.',
    status: 'completed',
    createdAt: '2026-11-18T16:40:00Z',
    quote: '$950'
  }
];

export const INITIAL_SITE_CONTENT = {
  key: 'homepage',
  heroEyebrow: 'YEMEN · KHORMAKSAR',
  heroTitle: 'Moments that inspire forever',
  heroDescription: 'Bespoke styling and design for weddings, engagements, marriage contracts, and private celebrations in Aden, Lovingly imagined and crafted by Sarah.',
  heroImage: '/hero-bouquet.jpg',
  heroCtaText: 'View showcases',
  heroTagline: 'زفاف · خطوبة · عقد قران · حفلات خاصة',
  aboutEyebrow: 'ABOUT LOREN EVENT · @SAR.H_KH',
  aboutTitle: 'Crafted with heart. Styled for your cherished moments.',
  aboutDescription: 'Founded by Sarah in Khormaksar, Yemen, Loren Event (Loren _event ✨🦋) brings bespoke artistry to every celebration. Whether you are planning a dream wedding, an intimate engagement ring ceremony, or a lavish banquet, we take pride in every delicate flower, candle, and mirror detail.',
  aboutImage: '/about-stage.jpg',
  aboutNumber: '32+',
  aboutNumberLabel: '— BESPOKE SETUPS IN ADEN & KHORMAKSAR',
  contactEyebrow: 'READY TO CELEBRATE? · تواصل معنا',
  contactTitle: "Let's design your dream event.",
  contactDescription: 'Planning a wedding, engagement, or special celebration in Yemen? Message us directly on Instagram or send an inquiry to discuss dates and bespoke styling packages.'
};

export const INITIAL_SETTINGS = {
  key: 'studio_settings',
  brandName: 'Loren Event (Loren _event ✨🦋)',
  officialTagline: 'FOR EVENT DESIGN',
  founder: 'Sarah (@sar.h_kh)',
  studioLocation: 'Yemen - Khormaksar, Aden',
  contactPhone: '+967 771 234 567',
  contactEmail: 'hello@lorenevent.com',
  instagramUrl: 'https://www.instagram.com/loren_event/',
  facebookUrl: 'https://www.facebook.com',
  linkedinUrl: 'https://www.linkedin.com',
  servicesOffered: 'زفاف · خطوبة · عقد قران · حفلات خاصة',
  notificationEmail: 'admin@lorenevent.com'
};

const INITIAL_ADMIN_PROFILE = {
  id: 'admin-1',
  email: 'admin@lorenevent.com',
  name: 'Sarah (سارة)',
  role: 'superadmin'
};

export function getInquiries() {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.INQUIRIES);
    if (!data) {
      localStorage.setItem(STORAGE_KEYS.INQUIRIES, JSON.stringify(INITIAL_INQUIRIES));
      return INITIAL_INQUIRIES;
    }
    return JSON.parse(data);
  } catch (err) {
    return INITIAL_INQUIRIES;
  }
}

export function saveInquiry(inquiryData) {
  const current = getInquiries();
  const newInquiry = {
    id: 'inq-' + Date.now(),
    name: inquiryData.name || 'Anonymous Client',
    email: inquiryData.email || '',
    phone: inquiryData.phone || '',
    occasion: inquiryData.occasion || 'WEDDINGS',
    date: inquiryData.date || 'TBD',
    location: inquiryData.location || 'Aden, Yemen',
    notes: inquiryData.notes || '',
    status: 'new',
    createdAt: new Date().toISOString(),
    quote: inquiryData.quote || 'Pending Review',
    internalNotes: inquiryData.internalNotes || ''
  };
  const updated = [newInquiry, ...current];
  localStorage.setItem(STORAGE_KEYS.INQUIRIES, JSON.stringify(updated));
  return newInquiry;
}

export function updateInquiryStatus(id, newStatus) {
  const current = getInquiries();
  const updated = current.map(item => item.id === id ? { ...item, status: newStatus } : item);
  localStorage.setItem(STORAGE_KEYS.INQUIRIES, JSON.stringify(updated));
  return { success: true, updatedId: id, newStatus, inquiries: updated };
}

export function updateInquiryQuote(id, quote) {
  const current = getInquiries();
  const updated = current.map(item => item.id === id ? { ...item, quote } : item);
  localStorage.setItem(STORAGE_KEYS.INQUIRIES, JSON.stringify(updated));
  return { success: true, updatedId: id, quote, inquiries: updated };
}

export function updateInquiryNotes(id, internalNotes) {
  const current = getInquiries();
  const updated = current.map(item => item.id === id ? { ...item, internalNotes } : item);
  localStorage.setItem(STORAGE_KEYS.INQUIRIES, JSON.stringify(updated));
  return { success: true, updatedId: id, internalNotes, inquiries: updated };
}

export function deleteInquiry(id) {
  const current = getInquiries();
  const updated = current.filter(item => item.id !== id);
  localStorage.setItem(STORAGE_KEYS.INQUIRIES, JSON.stringify(updated));
  return { success: true, id, inquiries: updated };
}

export function getShowcaseEvents() {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.EVENTS);
    if (!data) {
      localStorage.setItem(STORAGE_KEYS.EVENTS, JSON.stringify(defaultEvents));
      return defaultEvents;
    }
    const parsed = JSON.parse(data);
    if (!Array.isArray(parsed)) {
      localStorage.setItem(STORAGE_KEYS.EVENTS, JSON.stringify(defaultEvents));
      return defaultEvents;
    }
    // If cached events contain old unsplash placeholders, sync with real artwork
    const hasOldPlaceholders = parsed.some(item => (item.coverImage || item.image || '').includes('unsplash.com'));
    if (hasOldPlaceholders) {
      localStorage.setItem(STORAGE_KEYS.EVENTS, JSON.stringify(defaultEvents));
      return defaultEvents;
    }
    const merged = parsed.map(item => {
      const def = defaultEvents.find(d => d.id === item.id);
      return {
        ...item,
        coverImage: item.coverImage || def?.coverImage || item.image,
        album: (item.album && item.album.length > 0) ? item.album : (def?.album || item.images || def?.images || [item.image]),
        images: (item.images && item.images.length > 0) ? item.images : (def?.images || item.album || def?.album || [item.image])
      };
    });
    return merged;
  } catch (err) {
    return defaultEvents;
  }
}

export function saveShowcaseEvent(eventItem) {
  const current = getShowcaseEvents();
  let updated;
  if (eventItem.id) {
    updated = current.map(e => e.id === eventItem.id ? eventItem : e);
  } else {
    const newEvent = {
      ...eventItem,
      id: Date.now(),
      date: eventItem.date || 'LOREN SIGNATURE'
    };
    updated = [newEvent, ...current];
  }
  localStorage.setItem(STORAGE_KEYS.EVENTS, JSON.stringify(updated));
  return updated;
}

export function deleteShowcaseEvent(id) {
  const current = getShowcaseEvents();
  const updated = current.filter(e => e.id !== id);
  localStorage.setItem(STORAGE_KEYS.EVENTS, JSON.stringify(updated));
  return updated;
}

export function getServicesStorage(all = false) {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SERVICES);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    const list = Array.isArray(parsed) ? parsed : [];
    const filtered = all ? list : list.filter(s => s.published !== false && s.status !== 'inactive');
    return [...filtered].sort((a, b) => (Number(a.order) || 0) - (Number(b.order) || 0));
  } catch (err) {
    return [];
  }
}

export function saveServiceStorage(serviceItem) {
  const current = getServicesStorage(true);
  const now = new Date().toISOString();
  const normalized = {
    title: (serviceItem.title || '').trim() || 'Untitled Service',
    arabicTitle: (serviceItem.arabicTitle || '').trim(),
    category: (serviceItem.category || 'Full Event Design').trim(),
    icon: serviceItem.icon || '✨',
    description: (serviceItem.description || '').trim(),
    price: serviceItem.price !== undefined ? String(serviceItem.price).trim() : '',
    image: (serviceItem.image || '').trim(),
    published: serviceItem.published !== false,
    order: Number(serviceItem.order) || current.length + 1
  };

  let saved;
  let updated;
  if (serviceItem.id) {
    const existing = current.find(s => String(s.id) === String(serviceItem.id));
    if (existing) {
      saved = { ...existing, ...normalized, id: existing.id, updatedAt: now };
      updated = current.map(s => (String(s.id) === String(serviceItem.id) ? saved : s));
    } else {
      saved = { ...normalized, id: serviceItem.id, createdAt: now, updatedAt: now };
      updated = [...current, saved];
    }
  } else {
    saved = { ...normalized, id: `srv-${Date.now()}`, createdAt: now, updatedAt: now };
    updated = [...current, saved];
  }

  localStorage.setItem(STORAGE_KEYS.SERVICES, JSON.stringify(updated));
  return { success: true, service: saved };
}

export function deleteServiceStorage(id) {
  const current = getServicesStorage(true);
  const updated = current.filter(s => String(s.id) !== String(id));
  localStorage.setItem(STORAGE_KEYS.SERVICES, JSON.stringify(updated));
  return { success: true };
}

export function getTestimonialsStorage(all = false) {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.TESTIMONIALS);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    const list = Array.isArray(parsed) ? parsed : [];
    const filtered = all ? list : list.filter(t => t.approved !== false);
    return [...filtered].sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
  } catch (err) {
    return [];
  }
}

export function saveTestimonialStorage(testimonialItem) {
  const current = getTestimonialsStorage(true);
  const now = new Date().toISOString();
  const normalized = {
    clientName: (testimonialItem.clientName || '').trim() || 'Valued Guest',
    occasion: (testimonialItem.occasion || 'Wedding').trim(),
    quote: (testimonialItem.quote || '').trim(),
    rating: Math.min(5, Math.max(1, Number(testimonialItem.rating) || 5)),
    location: (testimonialItem.location || 'Aden, Yemen').trim(),
    date: (testimonialItem.date || new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })).trim(),
    approved: testimonialItem.approved !== false
  };

  let saved;
  let updated;
  if (testimonialItem.id) {
    const existing = current.find(t => String(t.id) === String(testimonialItem.id));
    if (existing) {
      saved = { ...existing, ...normalized, id: existing.id };
      updated = current.map(t => (String(t.id) === String(testimonialItem.id) ? saved : t));
    } else {
      saved = { ...normalized, id: testimonialItem.id, createdAt: testimonialItem.createdAt || now };
      updated = [saved, ...current];
    }
  } else {
    saved = { ...normalized, id: `test-${Date.now()}`, createdAt: now };
    updated = [saved, ...current];
  }

  localStorage.setItem(STORAGE_KEYS.TESTIMONIALS, JSON.stringify(updated));
  return { success: true, testimonial: saved };
}

export function deleteTestimonialStorage(id) {
  const current = getTestimonialsStorage(true);
  const updated = current.filter(t => String(t.id) !== String(id));
  localStorage.setItem(STORAGE_KEYS.TESTIMONIALS, JSON.stringify(updated));
  return { success: true };
}

export function getSiteContentStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SITE_CONTENT);
    if (!raw) return { ...INITIAL_SITE_CONTENT };
    return { ...INITIAL_SITE_CONTENT, ...JSON.parse(raw) };
  } catch (err) {
    return { ...INITIAL_SITE_CONTENT };
  }
}

export function saveSiteContentStorage(content) {
  const merged = { ...getSiteContentStorage(), ...content, key: 'homepage' };
  localStorage.setItem(STORAGE_KEYS.SITE_CONTENT, JSON.stringify(merged));
  return { success: true, message: 'Homepage content updated successfully', content: merged };
}

export function resetSiteContentStorage() {
  const reset = { ...INITIAL_SITE_CONTENT };
  localStorage.setItem(STORAGE_KEYS.SITE_CONTENT, JSON.stringify(reset));
  return { success: true, message: 'Homepage content restored to defaults', content: reset };
}

export function getSettingsStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SETTINGS);
    if (!raw) return { ...INITIAL_SETTINGS };
    return { ...INITIAL_SETTINGS, ...JSON.parse(raw) };
  } catch (err) {
    return { ...INITIAL_SETTINGS };
  }
}

export function saveSettingsStorage(settings) {
  const merged = { ...getSettingsStorage(), ...settings, key: 'studio_settings' };
  localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(merged));
  return { success: true, message: 'Studio settings updated successfully', settings: merged };
}

export function getAdminProfileStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.ADMIN_PROFILE);
    if (!raw) return { ...INITIAL_ADMIN_PROFILE };
    return { ...INITIAL_ADMIN_PROFILE, ...JSON.parse(raw) };
  } catch {
    return { ...INITIAL_ADMIN_PROFILE };
  }
}

export function saveAdminProfileStorage(profileData) {
  const merged = { ...getAdminProfileStorage(), ...profileData };
  localStorage.setItem(STORAGE_KEYS.ADMIN_PROFILE, JSON.stringify(merged));
  return { success: true, user: merged };
}

export function getDashboardStatsStorage() {
  const inquiries = getInquiries();
  const services = getServicesStorage(false);
  const confirmed = inquiries.filter(i => (i.status || '').toLowerCase() === 'confirmed');
  const completed = inquiries.filter(i => (i.status || '').toLowerCase() === 'completed');
  const pending = inquiries.filter(i => ['new', 'contacted'].includes((i.status || '').toLowerCase()));

  const revenueSum = [...confirmed, ...completed].reduce((sum, item) => {
    const num = Number(String(item.quote || '').replace(/[^0-9.]/g, ''));
    return sum + (Number.isFinite(num) ? num : 0);
  }, 0);

  return {
    totalBookings: confirmed.length + completed.length,
    pendingBookings: pending.length,
    confirmedBookings: confirmed.length,
    completedEvents: completed.length,
    totalServices: services.length,
    estimatedRevenue: `$${revenueSum.toLocaleString()}`
  };
}

export function getBackendConfig() {
  const envUrl = typeof import.meta !== 'undefined' && import.meta.env?.VITE_API_URL;
  const envMode = typeof import.meta !== 'undefined' && import.meta.env?.VITE_API_MODE;

  const defaultConfig = {
    apiBaseUrl: envUrl || 'http://lorenevent-production.up.railway.app/',
    mode: envMode || (envUrl ? 'live' : 'mock'),
    apiKey: 'loren_live_sec_99a8b1c2',
    enableWebhooks: false,
    webhookUrl: 'https://api.lorenevent.com/webhooks/inquiries',
  };
  try {
    const data = localStorage.getItem(STORAGE_KEYS.CONFIG);
    return data ? { ...defaultConfig, ...JSON.parse(data) } : defaultConfig;
  } catch (err) {
    return defaultConfig;
  }
}

export function saveBackendConfig(config) {
  localStorage.setItem(STORAGE_KEYS.CONFIG, JSON.stringify(config));
  return config;
}

export function exportDatabaseJson() {
  return JSON.stringify({
    exportedAt: new Date().toISOString(),
    version: '1.0.0',
    brand: 'Loren Event (Loren _event ✨🦋)',
    location: 'Yemen-Khormaksar',
    designer: '@sar.h_kh',
    inquiries: getInquiries(),
    showcases: getShowcaseEvents(),
    services: getServicesStorage(true),
    testimonials: getTestimonialsStorage(true),
    siteContent: getSiteContentStorage(),
    settings: getSettingsStorage(),
    config: getBackendConfig()
  }, null, 2);
}

export function importDatabaseJson(jsonString) {
  try {
    const parsed = JSON.parse(jsonString);
    if (parsed.inquiries) localStorage.setItem(STORAGE_KEYS.INQUIRIES, JSON.stringify(parsed.inquiries));
    if (parsed.showcases) localStorage.setItem(STORAGE_KEYS.EVENTS, JSON.stringify(parsed.showcases));
    if (parsed.services) localStorage.setItem(STORAGE_KEYS.SERVICES, JSON.stringify(parsed.services));
    if (parsed.testimonials) localStorage.setItem(STORAGE_KEYS.TESTIMONIALS, JSON.stringify(parsed.testimonials));
    if (parsed.siteContent) localStorage.setItem(STORAGE_KEYS.SITE_CONTENT, JSON.stringify(parsed.siteContent));
    if (parsed.settings) localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(parsed.settings));
    if (parsed.config) localStorage.setItem(STORAGE_KEYS.CONFIG, JSON.stringify(parsed.config));
    return { success: true, message: 'Database imported successfully!' };
  } catch (err) {
    return { success: false, message: 'Invalid JSON payload: ' + err.message };
  }
}
