import mongoose from 'mongoose';

const SettingSchema = new mongoose.Schema({
  key: { type: String, default: 'studio_settings', unique: true },
  brandName: { type: String, default: 'Loren Event (Loren _event ✨🦋)' },
  officialTagline: { type: String, default: 'FOR EVENT DESIGN' },
  founder: { type: String, default: 'Sarah (@sar.h_kh)' },
  studioLocation: { type: String, default: 'Yemen - Khormaksar, Aden' },
  contactPhone: { type: String, default: '+967 771 234 567' },
  contactEmail: { type: String, default: 'hello@lorenevent.com' },
  instagramUrl: { type: String, default: 'https://www.instagram.com/loren_event/' },
  facebookUrl: { type: String, default: 'https://www.facebook.com' },
  linkedinUrl: { type: String, default: 'https://www.linkedin.com' },
  servicesOffered: { type: String, default: 'زفاف · خطوبة · عقد قران · حفلات خاصة' },
  notificationEmail: { type: String, default: 'admin@lorenevent.com' }
}, { timestamps: true });

export const SettingModel = mongoose.models.Setting || mongoose.model('Setting', SettingSchema);
