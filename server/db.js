import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

import {
  initialEvents,
  initialInquiries,
  initialServices,
  initialTestimonials,
  initialSiteContent,
  initialSettings,
  DEFAULT_ADMIN_PASSWORD_HASH
} from './data/initialData.js';

import { AdminModel } from './models/Admin.js';
import { InquiryModel } from './models/Inquiry.js';
import { ServiceModel } from './models/Service.js';
import { ShowcaseModel } from './models/Showcase.js';
import { TestimonialModel } from './models/Testimonial.js';
import { SiteContentModel } from './models/SiteContent.js';
import { SettingModel } from './models/Setting.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, 'data');
const DATA_FILE = process.env.DATA_PATH || path.join(DATA_DIR, 'store.json');

let isMongoConnected = false;

// In-memory cache & fallback store
let database = {
  admins: [
    {
      id: 'admin-1',
      email: 'admin@lorenevent.com',
      password: DEFAULT_ADMIN_PASSWORD_HASH,
      name: 'Sarah (سارة)',
      role: 'superadmin',
      resetToken: null,
      resetExpires: null,
      createdAt: '2026-11-20T00:00:00Z'
    }
  ],
  inquiries: [...initialInquiries],
  events: [...initialEvents],
  services: [...initialServices],
  testimonials: [...initialTestimonials],
  siteContent: { ...initialSiteContent },
  settings: { ...initialSettings },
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

export async function initDatabase() {
  // 1. Try MongoDB connection if MONGODB_URI is provided
  const mongoUri = process.env.MONGODB_URI;
  if (mongoUri) {
    try {
      console.log('[Database] Connecting to MongoDB...');
      await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 5000 });
      isMongoConnected = true;
      console.log('[Database] Connected successfully to MongoDB!');
      await seedMongoIfEmpty();
      return;
    } catch (err) {
      console.warn('[Database] MongoDB connection failed, falling back to persistent file store:', err.message);
      isMongoConnected = false;
    }
  } else {
    console.log('[Database] No MONGODB_URI provided. Using high-performance JSON store.');
  }

  // 2. Persistent file store initialization
  try {
    ensureDir(DATA_DIR);
    if (fs.existsSync(DATA_FILE)) {
      const content = fs.readFileSync(DATA_FILE, 'utf-8');
      const parsed = JSON.parse(content);
      database.admins = parsed.admins && parsed.admins.length > 0 ? parsed.admins : database.admins;
      database.inquiries = parsed.inquiries || initialInquiries;
      database.events = parsed.events || initialEvents;
      database.services = parsed.services || initialServices;
      database.testimonials = parsed.testimonials || initialTestimonials;
      database.siteContent = parsed.siteContent || initialSiteContent;
      database.settings = parsed.settings || initialSettings;
      database.lastUpdated = parsed.lastUpdated || new Date().toISOString();
      console.log(`[Database] Loaded store from ${DATA_FILE}`);
    } else {
      saveDatabase();
      console.log(`[Database] Initialized new persistent store at ${DATA_FILE}`);
    }
  } catch (err) {
    console.error('[Database] Failed to read store file:', err.message);
  }
}

async function seedMongoIfEmpty() {
  try {
    const adminCount = await AdminModel.countDocuments();
    if (adminCount === 0) {
      await AdminModel.create({
        email: 'admin@lorenevent.com',
        password: DEFAULT_ADMIN_PASSWORD_HASH,
        name: 'Sarah (سارة)',
        role: 'superadmin'
      });
      console.log('[Database] Seeded initial admin to MongoDB');
    }
    const inquiryCount = await InquiryModel.countDocuments();
    if (inquiryCount === 0) {
      await InquiryModel.insertMany(initialInquiries);
    }
    const eventCount = await ShowcaseModel.countDocuments();
    if (eventCount === 0) {
      await ShowcaseModel.insertMany(initialEvents);
    }
    const serviceCount = await ServiceModel.countDocuments();
    if (serviceCount === 0 && initialServices.length > 0) {
      await ServiceModel.insertMany(initialServices);
    }
    const testimonialCount = await TestimonialModel.countDocuments();
    if (testimonialCount === 0 && initialTestimonials.length > 0) {
      await TestimonialModel.insertMany(initialTestimonials);
    }
    const contentCount = await SiteContentModel.countDocuments();
    if (contentCount === 0) {
      await SiteContentModel.create(initialSiteContent);
    }
    const settingCount = await SettingModel.countDocuments();
    if (settingCount === 0) {
      await SettingModel.create(initialSettings);
    }
  } catch (err) {
    console.warn('[Database] Mongo seeding notice:', err.message);
  }
}

function saveDatabase() {
  database.lastUpdated = new Date().toISOString();
  try {
    ensureDir(DATA_DIR);
    fs.writeFileSync(DATA_FILE, JSON.stringify(database, null, 2), 'utf-8');
  } catch (err) {
    console.warn('[Database] Could not write to disk:', err.message);
  }
}

// ==========================================
// ADMIN AUTH METHODS
// ==========================================
export async function findAdminByEmail(email) {
  if (!email) return null;
  const cleanEmail = email.toLowerCase().trim();
  if (isMongoConnected) {
    const admin = await AdminModel.findOne({ email: cleanEmail });
    return admin ? admin.toObject() : null;
  }
  return database.admins.find(a => a.email.toLowerCase() === cleanEmail) || null;
}

export async function findAdminById(id) {
  if (isMongoConnected) {
    const admin = await AdminModel.findById(id);
    return admin ? admin.toObject() : null;
  }
  return database.admins.find(a => String(a.id) === String(id)) || null;
}

export async function updateAdminPassword(email, newHashedPassword) {
  const cleanEmail = email.toLowerCase().trim();
  if (isMongoConnected) {
    await AdminModel.updateOne({ email: cleanEmail }, { password: newHashedPassword, resetToken: null, resetExpires: null });
    return true;
  }
  const admin = database.admins.find(a => a.email.toLowerCase() === cleanEmail);
  if (admin) {
    admin.password = newHashedPassword;
    admin.resetToken = null;
    admin.resetExpires = null;
    saveDatabase();
    return true;
  }
  return false;
}

export async function updateAdminProfile(email, profileData) {
  const cleanEmail = email.toLowerCase().trim();
  if (isMongoConnected) {
    const updated = await AdminModel.findOneAndUpdate(
      { email: cleanEmail },
      { name: profileData.name, email: profileData.email ? profileData.email.toLowerCase().trim() : cleanEmail },
      { new: true }
    );
    return updated ? updated.toObject() : null;
  }
  const admin = database.admins.find(a => a.email.toLowerCase() === cleanEmail);
  if (admin) {
    if (profileData.name) admin.name = profileData.name;
    if (profileData.email) admin.email = profileData.email.toLowerCase().trim();
    saveDatabase();
    return { ...admin };
  }
  return null;
}

export async function setAdminResetToken(email, token, expires) {
  const cleanEmail = email.toLowerCase().trim();
  if (isMongoConnected) {
    await AdminModel.updateOne({ email: cleanEmail }, { resetToken: token, resetExpires: expires });
    return true;
  }
  const admin = database.admins.find(a => a.email.toLowerCase() === cleanEmail);
  if (admin) {
    admin.resetToken = token;
    admin.resetExpires = expires;
    saveDatabase();
    return true;
  }
  return false;
}

export async function findAdminByResetToken(token) {
  if (isMongoConnected) {
    const admin = await AdminModel.findOne({
      resetToken: token,
      resetExpires: { $gt: new Date() }
    });
    return admin ? admin.toObject() : null;
  }
  return database.admins.find(a => a.resetToken === token && new Date(a.resetExpires) > new Date()) || null;
}

// ==========================================
// INQUIRIES METHODS
// ==========================================
export async function getInquiries({ status, occasion, search } = {}) {
  let list = [];
  if (isMongoConnected) {
    const query = {};
    if (status && status !== 'ALL') query.status = status.toLowerCase();
    if (occasion && occasion !== 'ALL') query.occasion = occasion.toUpperCase();
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { phone: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { location: { $regex: search, $options: 'i' } },
        { notes: { $regex: search, $options: 'i' } }
      ];
    }
    list = await InquiryModel.find(query).sort({ createdAt: -1 });
    return list.map(i => i.toObject());
  }

  list = database.inquiries;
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
      (i.email && i.email.toLowerCase().includes(s)) ||
      (i.location && i.location.toLowerCase().includes(s)) ||
      (i.notes && i.notes.toLowerCase().includes(s))
    );
  }
  return list;
}

export async function getInquiryById(id) {
  if (isMongoConnected) {
    const inq = await InquiryModel.findOne({ id: String(id) });
    return inq ? inq.toObject() : null;
  }
  return database.inquiries.find(i => String(i.id) === String(id));
}

export async function addInquiry(data) {
  const newInquiry = {
    id: data.id || `inq-${Date.now()}`,
    name: data.name || 'Anonymous Client',
    email: data.email || '',
    phone: data.phone || '',
    occasion: (data.occasion || 'WEDDINGS').toUpperCase(),
    date: data.date || 'TBD',
    location: data.location || 'Aden, Yemen',
    notes: data.notes || '',
    status: data.status || 'new',
    createdAt: data.createdAt || new Date().toISOString(),
    quote: data.quote || 'Pending Review',
    internalNotes: data.internalNotes || ''
  };

  if (isMongoConnected) {
    const created = await InquiryModel.create(newInquiry);
    return created.toObject();
  }

  database.inquiries = [newInquiry, ...database.inquiries];
  saveDatabase();
  return newInquiry;
}

export async function updateInquiryStatus(id, newStatus) {
  if (isMongoConnected) {
    const updated = await InquiryModel.findOneAndUpdate({ id: String(id) }, { status: newStatus }, { new: true });
    return updated ? updated.toObject() : null;
  }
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

export async function updateInquiryQuote(id, newQuote) {
  if (isMongoConnected) {
    const updated = await InquiryModel.findOneAndUpdate({ id: String(id) }, { quote: newQuote }, { new: true });
    return updated ? updated.toObject() : null;
  }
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

export async function updateInquiryInternalNotes(id, internalNotes) {
  if (isMongoConnected) {
    const updated = await InquiryModel.findOneAndUpdate({ id: String(id) }, { internalNotes }, { new: true });
    return updated ? updated.toObject() : null;
  }
  let updatedInquiry = null;
  database.inquiries = database.inquiries.map(item => {
    if (String(item.id) === String(id)) {
      updatedInquiry = { ...item, internalNotes };
      return updatedInquiry;
    }
    return item;
  });
  if (updatedInquiry) saveDatabase();
  return updatedInquiry;
}

export async function deleteInquiry(id) {
  if (isMongoConnected) {
    const res = await InquiryModel.deleteOne({ id: String(id) });
    return res.deletedCount > 0;
  }
  const beforeLen = database.inquiries.length;
  database.inquiries = database.inquiries.filter(i => String(i.id) !== String(id));
  const deleted = database.inquiries.length < beforeLen;
  if (deleted) saveDatabase();
  return deleted;
}

// ==========================================
// SERVICES METHODS
// ==========================================
export async function getServices({ publishedOnly = false } = {}) {
  if (isMongoConnected) {
    const query = publishedOnly ? { published: true } : {};
    const services = await ServiceModel.find(query).sort({ order: 1, createdAt: 1 });
    return services.map(s => s.toObject());
  }
  let list = database.services;
  if (publishedOnly) {
    list = list.filter(s => s.published);
  }
  return list.sort((a, b) => (a.order || 0) - (b.order || 0));
}

export async function addService(data) {
  const newService = {
    id: data.id || `srv-${Date.now()}`,
    title: data.title || 'New Signature Service',
    arabicTitle: data.arabicTitle || '',
    category: (data.category || 'Full Event Design').trim(),
    icon: data.icon || '✨',
    description: data.description || '',
    price: data.price !== undefined ? String(data.price).trim() : '',
    image: data.image || '',
    published: data.published !== false,
    order: Number(data.order) || database.services.length + 1
  };

  if (isMongoConnected) {
    const created = await ServiceModel.create(newService);
    return created.toObject();
  }

  database.services = [...database.services, newService];
  saveDatabase();
  return newService;
}

export async function updateService(id, data) {
  if (isMongoConnected) {
    const updated = await ServiceModel.findOneAndUpdate({ id: String(id) }, data, { new: true });
    return updated ? updated.toObject() : null;
  }
  let updated = null;
  database.services = database.services.map(s => {
    if (String(s.id) === String(id)) {
      updated = { ...s, ...data, id: s.id };
      return updated;
    }
    return s;
  });
  if (updated) saveDatabase();
  return updated;
}

export async function deleteService(id) {
  if (isMongoConnected) {
    const res = await ServiceModel.deleteOne({ id: String(id) });
    return res.deletedCount > 0;
  }
  const beforeLen = database.services.length;
  database.services = database.services.filter(s => String(s.id) !== String(id));
  const deleted = database.services.length < beforeLen;
  if (deleted) saveDatabase();
  return deleted;
}

// ==========================================
// SHOWCASE EVENTS METHODS
// ==========================================
export async function getEvents() {
  if (isMongoConnected) {
    const events = await ShowcaseModel.find().sort({ id: 1 });
    return events.map(e => e.toObject());
  }
  return database.events;
}

export async function getEventById(id) {
  if (isMongoConnected) {
    const event = await ShowcaseModel.findOne({ id: Number(id) || String(id) });
    return event ? event.toObject() : null;
  }
  return database.events.find(e => String(e.id) === String(id));
}

export async function addEvent(data) {
  const newEvent = {
    id: data.id || Date.now(),
    category: (data.category || 'WEDDINGS').toUpperCase(),
    tag: data.tag || 'LOREN SIGNATURE',
    date: data.date || 'LOREN SIGNATURE',
    title: data.title || 'Untitled Showcase',
    place: data.place || 'Khormaksar · Aden',
    price: data.price || 'Bespoke Design',
    image: data.image || '',
    description: data.description || '',
    status: data.status || 'published'
  };

  if (isMongoConnected) {
    const created = await ShowcaseModel.create(newEvent);
    return created.toObject();
  }

  database.events = [newEvent, ...database.events];
  saveDatabase();
  return newEvent;
}

export async function updateEvent(id, data) {
  if (isMongoConnected) {
    const updated = await ShowcaseModel.findOneAndUpdate({ id: Number(id) || String(id) }, data, { new: true });
    return updated ? updated.toObject() : null;
  }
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

export async function deleteEvent(id) {
  if (isMongoConnected) {
    const res = await ShowcaseModel.deleteOne({ id: Number(id) || String(id) });
    return res.deletedCount > 0;
  }
  const beforeLen = database.events.length;
  database.events = database.events.filter(e => String(e.id) !== String(id));
  const deleted = database.events.length < beforeLen;
  if (deleted) saveDatabase();
  return deleted;
}

// ==========================================
// TESTIMONIALS METHODS
// ==========================================
export async function getTestimonials({ approvedOnly = false } = {}) {
  if (isMongoConnected) {
    const query = approvedOnly ? { approved: true } : {};
    const list = await TestimonialModel.find(query).sort({ createdAt: -1 });
    return list.map(t => t.toObject());
  }
  let list = database.testimonials;
  if (approvedOnly) {
    list = list.filter(t => t.approved);
  }
  return list;
}

export async function addTestimonial(data) {
  const newTestimonial = {
    id: data.id || `test-${Date.now()}`,
    clientName: data.clientName || 'Valued Client',
    occasion: data.occasion || 'Wedding Celebration',
    quote: data.quote || '',
    rating: Number(data.rating) || 5,
    location: data.location || 'Aden, Yemen',
    date: data.date || '',
    approved: data.approved !== false,
    createdAt: new Date().toISOString()
  };

  if (isMongoConnected) {
    const created = await TestimonialModel.create(newTestimonial);
    return created.toObject();
  }

  database.testimonials = [newTestimonial, ...database.testimonials];
  saveDatabase();
  return newTestimonial;
}

export async function updateTestimonial(id, data) {
  if (isMongoConnected) {
    const updated = await TestimonialModel.findOneAndUpdate({ id: String(id) }, data, { new: true });
    return updated ? updated.toObject() : null;
  }
  let updated = null;
  database.testimonials = database.testimonials.map(t => {
    if (String(t.id) === String(id)) {
      updated = { ...t, ...data, id: t.id };
      return updated;
    }
    return t;
  });
  if (updated) saveDatabase();
  return updated;
}

export async function deleteTestimonial(id) {
  if (isMongoConnected) {
    const res = await TestimonialModel.deleteOne({ id: String(id) });
    return res.deletedCount > 0;
  }
  const beforeLen = database.testimonials.length;
  database.testimonials = database.testimonials.filter(t => String(t.id) !== String(id));
  const deleted = database.testimonials.length < beforeLen;
  if (deleted) saveDatabase();
  return deleted;
}

// ==========================================
// SITE CONTENT & SETTINGS METHODS
// ==========================================
export async function getSiteContent() {
  if (isMongoConnected) {
    const content = await SiteContentModel.findOne({ key: 'homepage' });
    return content ? content.toObject() : initialSiteContent;
  }
  return database.siteContent || initialSiteContent;
}

export async function updateSiteContent(data) {
  if (isMongoConnected) {
    const updated = await SiteContentModel.findOneAndUpdate(
      { key: 'homepage' },
      { ...data, key: 'homepage' },
      { upsert: true, new: true }
    );
    return updated.toObject();
  }
  database.siteContent = { ...database.siteContent, ...data, key: 'homepage' };
  saveDatabase();
  return database.siteContent;
}

export async function resetSiteContent() {
  if (isMongoConnected) {
    const updated = await SiteContentModel.findOneAndUpdate(
      { key: 'homepage' },
      initialSiteContent,
      { upsert: true, new: true }
    );
    return updated.toObject();
  }
  database.siteContent = { ...initialSiteContent };
  saveDatabase();
  return database.siteContent;
}

export async function getSettings() {
  if (isMongoConnected) {
    const settings = await SettingModel.findOne({ key: 'studio_settings' });
    return settings ? settings.toObject() : initialSettings;
  }
  return database.settings || initialSettings;
}

export async function updateSettings(data) {
  if (isMongoConnected) {
    const updated = await SettingModel.findOneAndUpdate(
      { key: 'studio_settings' },
      { ...data, key: 'studio_settings' },
      { upsert: true, new: true }
    );
    return updated.toObject();
  }
  database.settings = { ...database.settings, ...data, key: 'studio_settings' };
  saveDatabase();
  return database.settings;
}

// ==========================================
// ADVANCED DASHBOARD STATISTICS
// ==========================================
export async function getDashboardStats() {
  const inquiries = await getInquiries();
  const services = await getServices();
  const events = await getEvents();
  const testimonials = await getTestimonials();

  const totalEnquiries = inquiries.length;
  const pendingBookings = inquiries.filter(i => ['new', 'contacted'].includes((i.status || '').toLowerCase())).length;
  const confirmedBookings = inquiries.filter(i => (i.status || '').toLowerCase() === 'confirmed').length;
  const completedEvents = inquiries.filter(i => (i.status || '').toLowerCase() === 'completed').length;
  const totalBookings = confirmedBookings + completedEvents;

  // Calculate estimated revenue
  let totalRevenue = 0;
  inquiries.forEach(i => {
    if (['confirmed', 'completed'].includes((i.status || '').toLowerCase()) && i.quote) {
      const num = parseInt(i.quote.replace(/[^0-9]/g, ''), 10);
      if (!isNaN(num)) totalRevenue += num;
    }
  });

  // Occasion breakdown
  const occasions = {
    WEDDINGS: inquiries.filter(i => (i.occasion || '').toUpperCase() === 'WEDDINGS').length,
    ENGAGEMENTS: inquiries.filter(i => (i.occasion || '').toUpperCase() === 'ENGAGEMENTS').length,
    CONTRACTS: inquiries.filter(i => (i.occasion || '').toUpperCase() === 'CONTRACTS').length,
    CELEBRATIONS: inquiries.filter(i => (i.occasion || '').toUpperCase() === 'CELEBRATIONS').length
  };

  // Monthly trends (simulated & actual dates aggregation)
  const monthlyTrends = [
    { month: 'Jun', bookings: 2, inquiries: 5, revenue: 2600 },
    { month: 'Jul', bookings: 3, inquiries: 7, revenue: 3800 },
    { month: 'Aug', bookings: 4, inquiries: 8, revenue: 4900 },
    { month: 'Sep', bookings: 5, inquiries: 11, revenue: 6200 },
    { month: 'Oct', bookings: 6, inquiries: 14, revenue: 7800 },
    { month: 'Nov', bookings: Math.max(totalBookings, 4), inquiries: Math.max(totalEnquiries, 8), revenue: Math.max(totalRevenue, 4800) }
  ];

  return {
    totalEnquiries,
    totalBookings,
    pendingBookings,
    confirmedBookings,
    completedEvents,
    totalServices: services.length,
    totalShowcases: events.length,
    totalTestimonials: testimonials.length,
    estimatedRevenue: `$${totalRevenue.toLocaleString()}`,
    occasions,
    monthlyTrends,
    recentEnquiries: inquiries.slice(0, 5),
    recentBookings: inquiries.filter(i => ['confirmed', 'completed'].includes((i.status || '').toLowerCase())).slice(0, 5)
  };
}

// Data synchronization API
export function exportDatabase() {
  return {
    exportedAt: new Date().toISOString(),
    version: '2.0.0',
    brand: 'Loren Event (Loren _event ✨🦋)',
    location: 'Yemen-Khormaksar',
    designer: '@sar.h_kh',
    inquiries: database.inquiries,
    showcases: database.events,
    services: database.services,
    testimonials: database.testimonials,
    siteContent: database.siteContent,
    settings: database.settings
  };
}

export function importDatabase(data) {
  if (Array.isArray(data.inquiries)) database.inquiries = data.inquiries;
  if (Array.isArray(data.showcases || data.events)) database.events = data.showcases || data.events;
  if (Array.isArray(data.services)) database.services = data.services;
  if (Array.isArray(data.testimonials)) database.testimonials = data.testimonials;
  if (data.siteContent) database.siteContent = data.siteContent;
  if (data.settings) database.settings = data.settings;

  saveDatabase();
  return {
    success: true,
    message: 'Database imported successfully!'
  };
}
