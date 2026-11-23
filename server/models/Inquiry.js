import mongoose from 'mongoose';

const InquirySchema = new mongoose.Schema({
  id: { type: String, unique: true },
  name: { type: String, required: true },
  email: { type: String, default: '' },
  phone: { type: String, required: true },
  occasion: { type: String, default: 'WEDDINGS' },
  date: { type: String, default: 'TBD' },
  location: { type: String, default: 'Aden, Yemen' },
  notes: { type: String, default: '' },
  status: { type: String, default: 'new' }, // new, contacted, confirmed, completed, cancelled
  quote: { type: String, default: 'Pending Review' },
  internalNotes: { type: String, default: '' },
  createdAt: { type: String, default: () => new Date().toISOString() }
}, { timestamps: true });

export const InquiryModel = mongoose.models.Inquiry || mongoose.model('Inquiry', InquirySchema);
