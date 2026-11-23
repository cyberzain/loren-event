import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { initialEvents, initialInquiries } from './data/initialData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Allow path override for Railway mounted persistent volumes
const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, 'data');
const DATA_FILE = process.env.DATA_PATH || path.join(DATA_DIR, 'store.json');

// In-memory cache
let database = {
  inquiries: [],
  events: [],
  lastUpdated: new Date().toISOString()
};

function ensureDir(dirPath) {
  if (!fs.existsSync(dirPath)) {
    try {
      fs.mkdirSync(dirPath, { recursive: true });
    } catch (err) {
      console.warn('Could not create directory:', dirPath, err.message);
    }
  }
}

export function initDatabase() {
  try {
    ensureDir(DATA_DIR);
    if (fs.existsSync(DATA_FILE)) {
      const content = fs.readFileSync(DATA_FILE, 'utf-8');
      const parsed = JSON.parse(content);
      database.inquiries = parsed.inquiries || initialInquiries;
      database.events = parsed.events || initialEvents;
      database.lastUpdated = parsed.lastUpdated || new Date().toISOString();
      console.log(`[Database] Loaded ${database.inquiries.length} inquiries & ${database.events.length} events from ${DATA_FILE}`);
    } else {
      database.inquiries = [...initialInquiries];
      database.events = [...initialEvents];
      saveDatabase();
      console.log(`[Database] Initialized new store at ${DATA_FILE}`);
    }
  } catch (err) {
    console.error('[Database] Failed to read database file, using in-memory defaults:', err.message);
    database.inquiries = [...initialInquiries];
    database.events = [...initialEvents];
  }
}

function saveDatabase() {
  database.lastUpdated = new Date().toISOString();
  try {
    ensureDir(DATA_DIR);
    fs.writeFileSync(DATA_FILE, JSON.stringify(database, null, 2), 'utf-8');
  } catch (err) {
    console.warn('[Database] Could not write to disk (read-only filesystem or permissions):', err.message);
  }
}

// Inquiries API
export function getInquiries({ status, occasion, search } = {}) {
  let list = database.inquiries;
  if (status && status !== 'ALL') {
    list = list.filter(i => (i.status || '').toLowerCase() === status.toLowerCase());
  }
  if (occasion && occasion !== 'ALL') {
    list = list.filter(i => (i.occasion || '').toUpperCase() === occasion.toUpperCase());
  }
  if (search) {
    const s = search.toLowerCase();
    list = list.filter(i =>
      (i.name && i.name.toLowerCase().includes(s)) ||
      (i.phone && i.phone.includes(s)) ||
      (i.location && i.location.toLowerCase().includes(s)) ||
      (i.notes && i.notes.toLowerCase().includes(s))
    );
  }
  return list;
}

export function getInquiryById(id) {
  return database.inquiries.find(i => String(i.id) === String(id));
}

export function addInquiry(data) {
  const newInquiry = {
    id: data.id || `inq-${Date.now()}`,
    name: data.name || 'Anonymous Client',
    phone: data.phone || '',
    occasion: (data.occasion || 'WEDDINGS').toUpperCase(),
    date: data.date || 'TBD',
    location: data.location || 'Aden, Yemen',
    notes: data.notes || '',
    status: data.status || 'new',
    createdAt: data.createdAt || new Date().toISOString(),
    quote: data.quote || 'Pending Review'
  };

  database.inquiries = [newInquiry, ...database.inquiries];
  saveDatabase();
  return newInquiry;
}

export function updateInquiryStatus(id, newStatus) {
  let updatedInquiry = null;
  database.inquiries = database.inquiries.map(item => {
    if (String(item.id) === String(id)) {
      updatedInquiry = { ...item, status: newStatus };
      return updatedInquiry;
    }
    return item;
  });
  if (updatedInquiry) saveDatabase();
  return updatedInquiry;
}

export function updateInquiryQuote(id, newQuote) {
  let updatedInquiry = null;
  database.inquiries = database.inquiries.map(item => {
    if (String(item.id) === String(id)) {
      updatedInquiry = { ...item, quote: newQuote };
      return updatedInquiry;
    }
    return item;
  });
  if (updatedInquiry) saveDatabase();
  return updatedInquiry;
}

export function deleteInquiry(id) {
  const beforeLen = database.inquiries.length;
  database.inquiries = database.inquiries.filter(i => String(i.id) !== String(id));
  const deleted = database.inquiries.length < beforeLen;
  if (deleted) saveDatabase();
  return deleted;
}

// Events API
export function getEvents() {
  return database.events;
}

export function getEventById(id) {
  return database.events.find(e => String(e.id) === String(id));
}

export function addEvent(data) {
  const newEvent = {
    id: data.id || Date.now(),
    category: (data.category || 'WEDDINGS').toUpperCase(),
    tag: data.tag || 'LOREN SIGNATURE',
    date: data.date || 'LOREN SIGNATURE',
    title: data.title || 'Untitled Showcase',
    place: data.place || 'Khormaksar · Aden',
    price: data.price || 'Bespoke Design',
    image: data.image || '',
    description: data.description || ''
  };

  database.events = [newEvent, ...database.events];
  saveDatabase();
  return newEvent;
}

export function updateEvent(id, data) {
  let updatedEvent = null;
  database.events = database.events.map(item => {
    if (String(item.id) === String(id)) {
      updatedEvent = { ...item, ...data, id: item.id };
      return updatedEvent;
    }
    return item;
  });
  if (updatedEvent) saveDatabase();
  return updatedEvent;
}

export function deleteEvent(id) {
  const beforeLen = database.events.length;
  database.events = database.events.filter(e => String(e.id) !== String(id));
  const deleted = database.events.length < beforeLen;
  if (deleted) saveDatabase();
  return deleted;
}

// Data synchronization API
export function exportDatabase() {
  return {
    exportedAt: new Date().toISOString(),
    version: '1.0.0',
    brand: 'Loren Event (Loren _event ✨🦋)',
    location: 'Yemen-Khormaksar',
    designer: '@sar.h_kh',
    inquiries: database.inquiries,
    showcases: database.events
  };
}

export function importDatabase(data) {
  if (Array.isArray(data.inquiries)) {
    database.inquiries = data.inquiries;
  }
  if (Array.isArray(data.showcases || data.events)) {
    database.events = data.showcases || data.events;
  }
  saveDatabase();
  return {
    success: true,
    inquiriesCount: database.inquiries.length,
    eventsCount: database.events.length
  };
}
