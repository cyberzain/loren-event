import mongoose from 'mongoose';

const ShowcaseSchema = new mongoose.Schema({
  id: { type: Number, unique: true },
  category: { type: String, default: 'WEDDINGS' },
  tag: { type: String, default: 'LOREN SIGNATURE' },
  date: { type: String, default: 'LOREN SIGNATURE' },
  title: { type: String, required: true },
  place: { type: String, default: 'Khormaksar · Aden' },
  price: { type: String, default: 'Bespoke Design' },
  image: { type: String, required: true },
  images: { type: [String], default: [] },
  description: { type: String, default: '' },
  status: { type: String, default: 'published' } // published, draft
}, { timestamps: true });

export const ShowcaseModel = mongoose.models.Showcase || mongoose.model('Showcase', ShowcaseSchema);
