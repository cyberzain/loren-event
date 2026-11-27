import bcrypt from 'bcryptjs';

export const initialEvents = [
  {
    id: 1,
    category: 'WEDDINGS',
    tag: 'زفاف · Bridal Canopy',
    date: 'LOREN SIGNATURE',
    title: 'Twilight Floral Canopy',
    place: 'Khormaksar · Aden',
    price: 'Bespoke Design',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85',
    coverImage: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85',
    album: [
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=85'
    ],
    images: [
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=85'
    ],
    description: 'Evening outdoor wedding canopy with warm golden lanterns, draped white chiffon, and fresh floral pathways.',
    status: 'published'
  },
  {
    id: 2,
    category: 'ENGAGEMENTS',
    tag: 'خطوبة · Ring Display',
    date: 'LOREN SIGNATURE',
    title: 'Blush Pedestal & Ring Table',
    place: 'Aden, Yemen',
    price: 'Custom Package',
    image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=85',
    images: [
      'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&w=1200&q=85'
    ],
    description: 'Fluted pedestals with champagne flutes, velvet ring cases, gold pedestals, and romantic rose bouquets.',
    status: 'published'
  },
  {
    id: 3,
    category: 'CONTRACTS',
    tag: 'عقد قران · Ceremony Table',
    date: 'LOREN SIGNATURE',
    title: 'Royal Katb Ktab Presentation',
    place: 'Khormaksar · Aden',
    price: 'Custom Styling',
    image: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1200&q=85',
    images: [
      'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=1200&q=85'
    ],
    description: 'Luxury mirror console, pearl & jewelry displays, tiered floral cake, and candelabra styling.',
    status: 'published'
  },
  {
    id: 4,
    category: 'ENGAGEMENTS',
    tag: 'شبكة · Jewelry Vanity',
    date: 'LOREN SIGNATURE',
    title: 'Candlelit Jewelry & Ring Suite',
    place: 'Aden, Yemen',
    price: 'Custom Package',
    image: 'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&w=1200&q=85',
    images: [
      'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=1200&q=85'
    ],
    description: 'Bespoke bridal necklace bust styling, vintage vanity mirrors, crystal candle stands, and fresh blooms.',
    status: 'published'
  },
  {
    id: 5,
    category: 'CELEBRATIONS',
    tag: 'استقبال · Reception Console',
    date: 'LOREN SIGNATURE',
    title: 'Floating Gold Floral Console',
    place: 'Private Venue · Aden',
    price: 'Bespoke Design',
    image: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=1200&q=85',
    images: [
      'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1200&q=85'
    ],
    description: 'Minimalist luxury gold console table with crystal candle pedestals, backdrop mirror, and pastel flower boxes.',
    status: 'published'
  },
  {
    id: 6,
    category: 'CELEBRATIONS',
    tag: 'حفلات · Celebration Stage',
    date: 'LOREN SIGNATURE',
    title: 'Modern Banquet Cake Podium',
    place: 'Aden, Yemen',
    price: 'Custom Setup',
    image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=85',
    images: [
      'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85'
    ],
    description: 'Tiered anniversary & birthday stage styling with cascading ivory runner, glass pedestals, and ambient uplighting.',
    status: 'published'
  }
];

export const initialInquiries = [
  {
    id: 'inq-101',
    name: 'Fatima Al-Saadi (فاطمة السعدي)',
    email: 'fatima.alsaadi@example.com',
    phone: '+967 771 234 567',
    occasion: 'WEDDINGS',
    date: 'Jan 15, 2027',
    location: 'Khormaksar Waterfront Hall · Aden',
    notes: 'Twilight bridal canopy setup with cascading blush roses and fairy light pathway. Around 250 guests.',
    status: 'new',
    createdAt: '2026-11-22T19:30:00Z',
    quote: '$1,800',
    internalNotes: 'Client requested twilight color palette consultation.'
  },
  {
    id: 'inq-102',
    name: 'Reem and Tariq (ريم وطارق)',
    email: 'reem.tariq@example.com',
    phone: '+967 733 987 654',
    occasion: 'ENGAGEMENTS',
    date: 'Dec 28, 2026',
    location: 'Private Villa · Khormaksar',
    notes: 'Fluted white ring pedestals, velvet jewelry cases, and blush flower box installations for ring exchange ceremony.',
    status: 'contacted',
    createdAt: '2026-11-21T14:15:00Z',
    quote: '$850',
    internalNotes: 'Contacted via WhatsApp, sent moodboard portfolio.'
  },
  {
    id: 'inq-103',
    name: 'Mariam Ba-Obaid (مريم باعبيد)',
    email: 'mariam.bao@example.com',
    phone: '+967 777 456 789',
    occasion: 'CONTRACTS',
    date: 'Jan 05, 2027',
    location: 'Al-Mansoorah Celebration Suite · Aden',
    notes: 'Royal Katb Ktab ceremony mirror console, tiered celebration cake backdrop, and candelabra lighting.',
    status: 'confirmed',
    createdAt: '2026-11-20T10:00:00Z',
    quote: '$1,200',
    internalNotes: 'Deposit received. Cake table measurements confirmed.'
  },
  {
    id: 'inq-104',
    name: 'Huda Al-Ahmadi (هدى الأحمدي)',
    email: 'huda.ahmadi@example.com',
    phone: '+967 734 555 888',
    occasion: 'CELEBRATIONS',
    date: 'Feb 10, 2027',
    location: 'Gold Mohur Hotel · Crater',
    notes: 'Family anniversary dinner banquet with pastel floral centerpieces and personalized entrance console.',
    status: 'completed',
    createdAt: '2026-11-18T16:40:00Z',
    quote: '$950',
    internalNotes: 'Event successfully concluded. High client satisfaction.'
  }
];

export const initialServices = [
  {
    id: 'srv-1',
    title: 'Bespoke Ring & Stage Tables',
    arabicTitle: 'طاولات دبل ومسارح خاصة',
    icon: '✳',
    description: 'Fluted pedestals, custom velvet ring cases, crystal glassware, and curated jewelry vanity mirrors.',
    price: 'Custom Styling',
    image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80',
    published: true,
    order: 1
  },
  {
    id: 'srv-2',
    title: 'Romantic Atmosphere & Lighting',
    arabicTitle: 'إضاءة رومانسية وممرات ورد',
    icon: '✨',
    description: 'Twilight fairy-lit canopies, draped chiffon fabrics, warm candlelight, and fresh rose arrangements.',
    price: 'Bespoke Package',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80',
    published: true,
    order: 2
  },
  {
    id: 'srv-3',
    title: 'Cared For by Sarah',
    arabicTitle: 'عناية كاملة وإشراف شخصي من سارة',
    icon: '🦋',
    description: 'Personalized attention from the initial design consultation to the final magical celebration in Aden.',
    price: 'Signature Service',
    image: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=800&q=80',
    published: true,
    order: 3
  }
];

export const initialTestimonials = [
  {
    id: 'test-1',
    clientName: 'فاطمة السعدي (Fatima Al-Saadi)',
    occasion: 'Wedding Celebration · Khormaksar',
    quote: 'Sarah made our wedding night feel like an absolute fairytale in Aden. Every candle, flower, and chiffon drape was executed to perfection.',
    rating: 5,
    location: 'Aden, Yemen',
    date: 'November 2026',
    approved: true
  },
  {
    id: 'test-2',
    clientName: 'ريم وطارق (Reem & Tariq)',
    occasion: 'Engagement Ceremony · Khormaksar',
    quote: 'The ring table and fluted pedestals were breathtaking. All our guests were taking photos all night. Thank you Loren Event!',
    rating: 5,
    location: 'Aden, Yemen',
    date: 'October 2026',
    approved: true
  },
  {
    id: 'test-3',
    clientName: 'مريم باعبيد (Mariam Ba-Obaid)',
    occasion: 'Katb Ktab Presentation · Al-Mansoorah',
    quote: 'The royal mirror console and floral styling for our contract ceremony was pure elegance. Sarah is truly Aden’s most talented stylist.',
    rating: 5,
    location: 'Aden, Yemen',
    date: 'September 2026',
    approved: true
  }
];

export const initialSiteContent = {
  key: 'homepage',
  heroEyebrow: '📍 YEMEN · KHORMAKSAR · @SAR.H_KH',
  heroTitle: 'Moments that inspire forever.',
  heroDescription: 'Bespoke styling and design for weddings, engagements, marriage contracts, and private celebrations in Aden, Lovingly imagined and crafted by Sarah.',
  heroImage: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1400&q=90',
  heroCtaText: 'View showcases',
  heroTagline: 'زفاف · خطوبة · عقد قران · حفلات خاصة',
  aboutEyebrow: 'ABOUT LOREN EVENT · @SAR.H_KH',
  aboutTitle: 'Crafted with heart. Styled for your cherished moments.',
  aboutDescription: 'Founded by Sarah in Khormaksar, Yemen, Loren Event (Loren _event ✨🦋) brings bespoke artistry to every celebration. Whether you are planning a dream wedding, an intimate engagement ring ceremony, or a lavish banquet, we take pride in every delicate flower, candle, and mirror detail.',
  aboutImage: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1400&q=85',
  aboutNumber: '32+',
  aboutNumberLabel: '— BESPOKE SETUPS IN ADEN & KHORMAKSAR',
  contactEyebrow: 'READY TO CELEBRATE? · تواصل معنا',
  contactTitle: "Let's design your dream event.",
  contactDescription: 'Planning a wedding, engagement, or special celebration in Yemen? Message us directly on Instagram or send an inquiry to discuss dates and bespoke styling packages.'
};

export const initialSettings = {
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

// Default hashed password for 'admin123'
export const DEFAULT_ADMIN_PASSWORD_HASH = bcrypt.hashSync('admin123', 10);
