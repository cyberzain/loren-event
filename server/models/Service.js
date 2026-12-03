import mongoose from 'mongoose';

const ServiceSchema = new mongoose.Schema({
  id: { type: String, unique: true },
  title: { type: String, required: true },
  arabicTitle: { type: String, default: '' },
  category: { type: String, default: 'Full Event Design' },
  icon: { type: String, default: '✨' },
  description: { type: String, default: '' },
  price: { type: String, default: '' },
  image: { type: String, default: '' },
  published: { type: Boolean, default: true },
  order: { type: Number, default: 0 }
}, { timestamps: true });

export const ServiceModel = mongoose.models.Service || mongoose.model('Service', ServiceSchema);
