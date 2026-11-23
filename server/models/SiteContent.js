import mongoose from 'mongoose';

const SiteContentSchema = new mongoose.Schema({
  key: { type: String, default: 'homepage', unique: true },
  heroEyebrow: { type: String, default: '📍 YEMEN · KHORMAKSAR · @SAR.H_KH' },
  heroTitle: { type: String, default: 'Moments that inspire forever.' },
  heroDescription: { type: String, default: 'Bespoke styling and design for weddings, engagements, marriage contracts, and private celebrations in Aden. Lovingly imagined and crafted by Sarah.' },
  heroImage: { type: String, default: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1400&q=90' },
  heroCtaText: { type: String, default: 'View showcases' },
  heroTagline: { type: String, default: 'زفاف · خطوبة · عقد قران · حفلات خاصة' },
  aboutEyebrow: { type: String, default: 'ABOUT LOREN EVENT · @SAR.H_KH' },
  aboutTitle: { type: String, default: 'Crafted with heart. Styled for your cherished moments.' },
  aboutDescription: { type: String, default: 'Founded by Sarah in Khormaksar, Yemen, Loren Event (Loren _event ✨🦋) brings bespoke artistry to every celebration. Whether you are planning a dream wedding, an intimate engagement ring ceremony, or a lavish banquet, we take pride in every delicate flower, candle, and mirror detail.' },
  aboutImage: { type: String, default: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1400&q=85' },
  aboutNumber: { type: String, default: '32+' },
  aboutNumberLabel: { type: String, default: '— BESPOKE SETUPS IN ADEN & KHORMAKSAR' },
  contactEyebrow: { type: String, default: 'READY TO CELEBRATE? · تواصل معنا' },
  contactTitle: { type: String, default: "Let's design your dream event." },
  contactDescription: { type: String, default: 'Planning a wedding, engagement, or special celebration in Yemen? Message us directly on Instagram or send an inquiry to discuss dates and bespoke styling packages.' }
}, { timestamps: true });

export const SiteContentModel = mongoose.models.SiteContent || mongoose.model('SiteContent', SiteContentSchema);
