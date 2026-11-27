import bcrypt from 'bcryptjs';

export const initialEvents = [
  {
    "id": 1,
    "category": "WEDDINGS",
    "tag": "زفاف · Bridal Suite & Floral Stage",
    "date": "LOREN SIGNATURE",
    "title": "Pure White Rose & Orchid Bridal Stage",
    "place": "Khormaksar · Aden",
    "price": "Bespoke Design",
    "coverImage": "/events/weddings/album-1/main.jpg",
    "image": "/events/weddings/album-1/main.jpg",
    "album": [
      "/events/weddings/album-1/main.jpg",
      "/events/weddings/album-1/photo_2026-11-26_15-41-45.jpg"
    ],
    "images": [
      "/events/weddings/album-1/main.jpg",
      "/events/weddings/album-1/photo_2026-11-26_15-41-45.jpg"
    ],
    "description": "Extravagant pure white bridal stage with cascading roses, delicate phalaenopsis orchids, romantic backlight canopy, and velvet seating.",
    "status": "published"
  },
  {
    "id": 2,
    "category": "WEDDINGS",
    "tag": "زفاف · Royal Entrance & Hallway",
    "date": "LOREN SIGNATURE",
    "title": "Golden Arch & Floral Aisle Runway",
    "place": "Gold Mohur · Aden",
    "price": "Luxury Package",
    "coverImage": "/events/weddings/album-2/photo_2026-11-25_12-29-10.jpg",
    "image": "/events/weddings/album-2/photo_2026-11-25_12-29-10.jpg",
    "album": [
      "/events/weddings/album-2/photo_2026-11-25_12-29-10.jpg",
      "/events/weddings/album-2/photo_2026-11-25_12-29-31.jpg"
    ],
    "images": [
      "/events/weddings/album-2/photo_2026-11-25_12-29-10.jpg",
      "/events/weddings/album-2/photo_2026-11-25_12-29-31.jpg"
    ],
    "description": "Regal wedding entrance featuring gilded archways, crystal chandeliers, floral plinths, and warm candle illumination along the bride walkway.",
    "status": "published"
  },
  {
    "id": 3,
    "category": "WEDDINGS",
    "tag": "زفاف · Grand Reception Stage",
    "date": "LOREN SIGNATURE",
    "title": "Majestic Blossom Bridal Archway",
    "place": "Crater Waterfront · Aden",
    "price": "Bespoke Design",
    "coverImage": "/events/weddings/album-3/photo_2026-11-26_15-42-06.jpg",
    "image": "/events/weddings/album-3/photo_2026-11-26_15-42-06.jpg",
    "album": [
      "/events/weddings/album-3/photo_2026-11-26_15-42-06.jpg"
    ],
    "images": [
      "/events/weddings/album-3/photo_2026-11-26_15-42-06.jpg"
    ],
    "description": "Grand-scale architectural arch layered with lush blush and ivory blossoms, cascading green foliage, and romantic ambient spotlights.",
    "status": "published"
  },
  {
    "id": 4,
    "category": "ENGAGEMENTS",
    "tag": "خطوبة · Ring Exchange Ceremony",
    "date": "LOREN SIGNATURE",
    "title": "Romantic Blush & Rose Gold Ring Salon",
    "place": "Aden, Yemen",
    "price": "Custom Styling",
    "coverImage": "/events/engagements/album-1/main.jpg",
    "image": "/events/engagements/album-1/main.jpg",
    "album": [
      "/events/engagements/album-1/main.jpg",
      "/events/engagements/album-1/photo_2026-11-25_12-28-51.jpg",
      "/events/engagements/album-1/photo_2026-11-26_15-41-38.jpg",
      "/events/engagements/album-1/photo_2026-11-26_15-54-05.jpg"
    ],
    "images": [
      "/events/engagements/album-1/main.jpg",
      "/events/engagements/album-1/photo_2026-11-25_12-28-51.jpg",
      "/events/engagements/album-1/photo_2026-11-26_15-41-38.jpg",
      "/events/engagements/album-1/photo_2026-11-26_15-54-05.jpg"
    ],
    "description": "Bespoke ring presentation salon styled with blush silk drapery, crystal ring display cushions, fluted floral columns, and delicate candle centerpieces.",
    "status": "published"
  },
  {
    "id": 5,
    "category": "ENGAGEMENTS",
    "tag": "خطوبة · Intimate Garden Engagement",
    "date": "LOREN SIGNATURE",
    "title": "Pastel Floral Console & Pedestal Suite",
    "place": "Khormaksar · Aden",
    "price": "Custom Package",
    "coverImage": "/events/engagements/album-2/photo_2026-11-25_11-36-34.jpg",
    "image": "/events/engagements/album-2/photo_2026-11-25_11-36-34.jpg",
    "album": [
      "/events/engagements/album-2/photo_2026-11-25_11-36-34.jpg",
      "/events/engagements/album-2/photo_2026-11-25_11-36-53.jpg",
      "/events/engagements/album-2/photo_2026-11-25_11-37-42.jpg"
    ],
    "images": [
      "/events/engagements/album-2/photo_2026-11-25_11-36-34.jpg",
      "/events/engagements/album-2/photo_2026-11-25_11-36-53.jpg",
      "/events/engagements/album-2/photo_2026-11-25_11-37-42.jpg"
    ],
    "description": "Charming pastel engagement setup featuring fluted cylindrical plinths, floating champagne flutes, velvet cases, and fresh rose installations.",
    "status": "published"
  },
  {
    "id": 6,
    "category": "ENGAGEMENTS",
    "tag": "خطوبة · Jewelry & Ring Vanity",
    "date": "LOREN SIGNATURE",
    "title": "Opulent Gold Pedestal Ring Display",
    "place": "Al-Mansoorah · Aden",
    "price": "Custom Styling",
    "coverImage": "/events/engagements/album-3/photo_2026-11-25_11-37-49.jpg",
    "image": "/events/engagements/album-3/photo_2026-11-25_11-37-49.jpg",
    "album": [
      "/events/engagements/album-3/photo_2026-11-25_11-37-49.jpg"
    ],
    "images": [
      "/events/engagements/album-3/photo_2026-11-25_11-37-49.jpg"
    ],
    "description": "Exclusive ring display setup showcasing golden geometric pedestals, personalized mirror monogram, and romantic blush floral accents.",
    "status": "published"
  },
  {
    "id": 7,
    "category": "ENGAGEMENTS",
    "tag": "خطوبة · Floral Backdrop & Photo Lounge",
    "date": "LOREN SIGNATURE",
    "title": "Dusty Rose & Peach Engagement Arch",
    "place": "Private Venue · Aden",
    "price": "Custom Package",
    "coverImage": "/events/engagements/album-4/photo_2026-11-25_12-30-00.jpg",
    "image": "/events/engagements/album-4/photo_2026-11-25_12-30-00.jpg",
    "album": [
      "/events/engagements/album-4/photo_2026-11-25_12-30-00.jpg"
    ],
    "images": [
      "/events/engagements/album-4/photo_2026-11-25_12-30-00.jpg"
    ],
    "description": "Contemporary archway layered with dusty rose, champagne, and blush garden roses framing a stylish couple photo lounge.",
    "status": "published"
  },
  {
    "id": 8,
    "category": "CONTRACTS",
    "tag": "عقد قران · Royal Katb Ktab Table",
    "date": "LOREN SIGNATURE",
    "title": "Regal Katb Ktab Signing Sanctuary",
    "place": "Khormaksar Waterfront · Aden",
    "price": "Bespoke Design",
    "coverImage": "/events/contracts/album-1/main1.jpg",
    "image": "/events/contracts/album-1/main1.jpg",
    "album": [
      "/events/contracts/album-1/main1.jpg",
      "/events/contracts/album-1/photo_2026-11-25_11-37-29.jpg",
      "/events/contracts/album-1/photo_2026-11-25_11-37-34.jpg",
      "/events/contracts/album-1/photo_2026-11-25_11-38-26.jpg",
      "/events/contracts/album-1/photo_2026-11-25_15-14-07.jpg"
    ],
    "images": [
      "/events/contracts/album-1/main1.jpg",
      "/events/contracts/album-1/photo_2026-11-25_11-37-29.jpg",
      "/events/contracts/album-1/photo_2026-11-25_11-37-34.jpg",
      "/events/contracts/album-1/photo_2026-11-25_11-38-26.jpg",
      "/events/contracts/album-1/photo_2026-11-25_15-14-07.jpg"
    ],
    "description": "Royal marriage contract ceremony suite with an ornate signing desk, Quran presentation stand, heirloom mirror console, and white floral arrangements.",
    "status": "published"
  },
  {
    "id": 9,
    "category": "CONTRACTS",
    "tag": "عقد قران · Classic White & Gold Salon",
    "date": "LOREN SIGNATURE",
    "title": "Ivory Elegance Marriage Contract Table",
    "place": "Aden, Yemen",
    "price": "Custom Styling",
    "coverImage": "/events/contracts/album-2/main_wh.jpg",
    "image": "/events/contracts/album-2/main_wh.jpg",
    "album": [
      "/events/contracts/album-2/main_wh.jpg",
      "/events/contracts/album-2/photo_2026-11-25_11-49-46.jpg",
      "/events/contracts/album-2/photo_2026-11-25_11-49-51.jpg",
      "/events/contracts/album-2/photo_2026-11-25_11-49-57.jpg",
      "/events/contracts/album-2/photo_2026-11-25_11-50-01.jpg"
    ],
    "images": [
      "/events/contracts/album-2/main_wh.jpg",
      "/events/contracts/album-2/photo_2026-11-25_11-49-46.jpg",
      "/events/contracts/album-2/photo_2026-11-25_11-49-51.jpg",
      "/events/contracts/album-2/photo_2026-11-25_11-49-57.jpg",
      "/events/contracts/album-2/photo_2026-11-25_11-50-01.jpg"
    ],
    "description": "Pure ivory and gold ceremony salon with tailored seating, calligraphic contract folder, candelabra lighting, and fragrant jasmine blooms.",
    "status": "published"
  },
  {
    "id": 10,
    "category": "CONTRACTS",
    "tag": "عقد قران · Warm Amber & Wood Suite",
    "date": "LOREN SIGNATURE",
    "title": "Warm Walnut & Antique Rose Ceremony Desk",
    "place": "Crater · Aden",
    "price": "Custom Package",
    "coverImage": "/events/contracts/album-3/main_brown.jpg",
    "image": "/events/contracts/album-3/main_brown.jpg",
    "album": [
      "/events/contracts/album-3/main_brown.jpg",
      "/events/contracts/album-3/gg.jpg",
      "/events/contracts/album-3/photo_2026-11-25_11-37-56.jpg",
      "/events/contracts/album-3/photo_2026-11-25_17-12-47.jpg"
    ],
    "images": [
      "/events/contracts/album-3/main_brown.jpg",
      "/events/contracts/album-3/gg.jpg",
      "/events/contracts/album-3/photo_2026-11-25_11-37-56.jpg",
      "/events/contracts/album-3/photo_2026-11-25_17-12-47.jpg"
    ],
    "description": "Sophisticated signing suite incorporating rich warm tones, handcrafted wooden console, velvet document folders, and lush rose garlands.",
    "status": "published"
  },
  {
    "id": 11,
    "category": "CONTRACTS",
    "tag": "عقد قران · Mirror & Crystal Table",
    "date": "LOREN SIGNATURE",
    "title": "Luminous Crystal Marriage Pavilion",
    "place": "Khormaksar · Aden",
    "price": "Bespoke Design",
    "coverImage": "/events/contracts/album-4/main_white.jpg",
    "image": "/events/contracts/album-4/main_white.jpg",
    "album": [
      "/events/contracts/album-4/main_white.jpg"
    ],
    "images": [
      "/events/contracts/album-4/main_white.jpg"
    ],
    "description": "Crystal candelabras, beveled mirror tabletop, and fragrant white florals create an enchanting ambiance for the sacred contract signing.",
    "status": "published"
  },
  {
    "id": 12,
    "category": "CELEBRATIONS",
    "tag": "حفلات · Velvet Red Celebration Stage",
    "date": "LOREN SIGNATURE",
    "title": "Crimson Velvet & Gilded Soirée Stage",
    "place": "Private Venue · Aden",
    "price": "Bespoke Styling",
    "coverImage": "/events/celebrations/album-1/main_red.jpg",
    "image": "/events/celebrations/album-1/main_red.jpg",
    "album": [
      "/events/celebrations/album-1/main_red.jpg"
    ],
    "images": [
      "/events/celebrations/album-1/main_red.jpg"
    ],
    "description": "Dramatic celebration stage featuring deep crimson velvet drapes, cascading red roses, golden plinths, and warm ambient soirée lighting.",
    "status": "published"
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
  heroImage: '/hero-bouquet.jpg',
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
