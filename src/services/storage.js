import { events as defaultEvents } from '../data/events';

const STORAGE_KEYS = {
  INQUIRIES: 'loren_inquiries',
  EVENTS: 'loren_events',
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
    phone: inquiryData.phone || '',
    occasion: inquiryData.occasion || 'WEDDINGS',
    date: inquiryData.date || 'TBD',
    location: inquiryData.location || 'Aden, Yemen',
    notes: inquiryData.notes || '',
    status: 'new',
    createdAt: new Date().toISOString(),
    quote: 'Pending Review'
  };
  const updated = [newInquiry, ...current];
  localStorage.setItem(STORAGE_KEYS.INQUIRIES, JSON.stringify(updated));
  return newInquiry;
}

export function updateInquiryStatus(id, newStatus) {
  const current = getInquiries();
  const updated = current.map(item => item.id === id ? { ...item, status: newStatus } : item);
  localStorage.setItem(STORAGE_KEYS.INQUIRIES, JSON.stringify(updated));
  return updated;
}

export function updateInquiryQuote(id, quote) {
  const current = getInquiries();
  const updated = current.map(item => item.id === id ? { ...item, quote } : item);
  localStorage.setItem(STORAGE_KEYS.INQUIRIES, JSON.stringify(updated));
  return updated;
}

export function deleteInquiry(id) {
  const current = getInquiries();
  const updated = current.filter(item => item.id !== id);
  localStorage.setItem(STORAGE_KEYS.INQUIRIES, JSON.stringify(updated));
  return updated;
}

export function getShowcaseEvents() {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.EVENTS);
    if (!data) {
      localStorage.setItem(STORAGE_KEYS.EVENTS, JSON.stringify(defaultEvents));
      return defaultEvents;
    }
    const parsed = JSON.parse(data);
    // If cached events contain old unsplash placeholders or mismatch count, sync with real artwork
    const hasOldPlaceholders = parsed.some(item => (item.coverImage || item.image || '').includes('unsplash.com'));
    if (hasOldPlaceholders || parsed.length !== defaultEvents.length) {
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

export function getBackendConfig() {
  const isLocalhost = typeof window !== 'undefined' && (
    window.location.hostname === 'localhost' ||
    window.location.hostname === '127.0.0.1' ||
    window.location.hostname.startsWith('192.168.') ||
    window.location.hostname.startsWith('10.') ||
    window.location.hostname.startsWith('172.') ||
    window.location.hostname.endsWith('.local')
  );
  const isProduction = typeof window !== 'undefined' && !isLocalhost;
  const autoBaseUrl = (typeof window !== 'undefined' && window.location.origin)
    ? `${window.location.origin}/api/v1`
    : 'http://localhost:5000/api/v1';

  const envUrl = typeof import.meta !== 'undefined' && import.meta.env?.VITE_API_URL;

  const defaultConfig = {
    apiBaseUrl: envUrl || autoBaseUrl,
    mode: isProduction ? 'live' : 'mock',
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
    config: getBackendConfig()
  }, null, 2);
}

export function importDatabaseJson(jsonString) {
  try {
    const parsed = JSON.parse(jsonString);
    if (parsed.inquiries) localStorage.setItem(STORAGE_KEYS.INQUIRIES, JSON.stringify(parsed.inquiries));
    if (parsed.showcases) localStorage.setItem(STORAGE_KEYS.EVENTS, JSON.stringify(parsed.showcases));
    if (parsed.config) localStorage.setItem(STORAGE_KEYS.CONFIG, JSON.stringify(parsed.config));
    return { success: true, message: 'Database imported successfully!' };
  } catch (err) {
    return { success: false, message: 'Invalid JSON payload: ' + err.message };
  }
}
