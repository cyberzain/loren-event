import mongoose from 'mongoose';

const TestimonialSchema = new mongoose.Schema({
  id: { type: String, unique: true },
  clientName: { type: String, required: true },
  occasion: { type: String, default: 'Wedding' },
  quote: { type: String, required: true },
  rating: { type: Number, default: 5 },
  location: { type: String, default: 'Aden, Yemen' },
  date: { type: String, default: '' },
  approved: { type: Boolean, default: true },
  createdAt: { type: String, default: () => new Date().toISOString() }
}, { timestamps: true });

export const TestimonialModel = mongoose.models.Testimonial || mongoose.model('Testimonial', TestimonialSchema);
