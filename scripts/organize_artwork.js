import fs from 'fs';
import path from 'path';

const srcRoot = 'c:\\Users\\zainu\\Downloads\\loren_event';
const destRoot = path.join(process.cwd(), 'public', 'events');

if (!fs.existsSync(destRoot)) {
  fs.mkdirSync(destRoot, { recursive: true });
}

const albumDefs = [
  // WEDDINGS
  {
    id: 1,
    folder: path.join('WEDDINGS', 'مجلد جديد'),
    destSub: path.join('weddings', 'album-1'),
    webPath: 'weddings/album-1',
    category: 'WEDDINGS',
    tag: 'زفاف · Bridal Suite & Floral Stage',
    title: 'Pure White Rose & Orchid Bridal Stage',
    place: 'Khormaksar · Aden',
    price: 'Bespoke Design',
    description: 'Extravagant pure white bridal stage with cascading roses, delicate phalaenopsis orchids, romantic backlight canopy, and velvet seating.',
    coverFileName: 'main.jpg'
  },
  {
    id: 2,
    folder: path.join('WEDDINGS', 'مجلد جديد (2)'),
    destSub: path.join('weddings', 'album-2'),
    webPath: 'weddings/album-2',
    category: 'WEDDINGS',
    tag: 'زفاف · Royal Entrance & Hallway',
    title: 'Golden Arch & Floral Aisle Runway',
    place: 'Gold Mohur · Aden',
    price: 'Luxury Package',
    description: 'Regal wedding entrance featuring gilded archways, crystal chandeliers, floral plinths, and warm candle illumination along the bride walkway.',
    coverFileName: 'photo_2026-11-25_12-29-10.jpg'
  },
  {
    id: 3,
    folder: path.join('WEDDINGS', 'مجلد جديد (3)'),
    destSub: path.join('weddings', 'album-3'),
    webPath: 'weddings/album-3',
    category: 'WEDDINGS',
    tag: 'زفاف · Grand Reception Stage',
    title: 'Majestic Blossom Bridal Archway',
    place: 'Crater Waterfront · Aden',
    price: 'Bespoke Design',
    description: 'Grand-scale architectural arch layered with lush blush and ivory blossoms, cascading green foliage, and romantic ambient spotlights.',
    coverFileName: 'photo_2026-11-26_15-42-06.jpg'
  },

  // ENGAGEMENTS
  {
    id: 4,
    folder: path.join('ENGAGEMENTS', 'مجلد جديد (7)'),
    destSub: path.join('engagements', 'album-1'),
    webPath: 'engagements/album-1',
    category: 'ENGAGEMENTS',
    tag: 'خطوبة · Ring Exchange Ceremony',
    title: 'Romantic Blush & Rose Gold Ring Salon',
    place: 'Aden, Yemen',
    price: 'Custom Styling',
    description: 'Bespoke ring presentation salon styled with blush silk drapery, crystal ring display cushions, fluted floral columns, and delicate candle centerpieces.',
    coverFileName: 'main.jpg'
  },
  {
    id: 5,
    folder: path.join('ENGAGEMENTS', 'مجلد جديد'),
    destSub: path.join('engagements', 'album-2'),
    webPath: 'engagements/album-2',
    category: 'ENGAGEMENTS',
    tag: 'خطوبة · Intimate Garden Engagement',
    title: 'Pastel Floral Console & Pedestal Suite',
    place: 'Khormaksar · Aden',
    price: 'Custom Package',
    description: 'Charming pastel engagement setup featuring fluted cylindrical plinths, floating champagne flutes, velvet cases, and fresh rose installations.',
    coverFileName: 'photo_2026-11-25_11-36-34.jpg'
  },
  {
    id: 6,
    folder: path.join('ENGAGEMENTS', 'مجلد جديد (3)'),
    destSub: path.join('engagements', 'album-3'),
    webPath: 'engagements/album-3',
    category: 'ENGAGEMENTS',
    tag: 'خطوبة · Jewelry & Ring Vanity',
    title: 'Opulent Gold Pedestal Ring Display',
    place: 'Al-Mansoorah · Aden',
    price: 'Custom Styling',
    description: 'Exclusive ring display setup showcasing golden geometric pedestals, personalized mirror monogram, and romantic blush floral accents.',
    coverFileName: 'photo_2026-11-25_11-37-49.jpg'
  },
  {
    id: 7,
    folder: path.join('ENGAGEMENTS', 'مجلد جديد (11)'),
    destSub: path.join('engagements', 'album-4'),
    webPath: 'engagements/album-4',
    category: 'ENGAGEMENTS',
    tag: 'خطوبة · Floral Backdrop & Photo Lounge',
    title: 'Dusty Rose & Peach Engagement Arch',
    place: 'Private Venue · Aden',
    price: 'Custom Package',
    description: 'Contemporary archway layered with dusty rose, champagne, and blush garden roses framing a stylish couple photo lounge.',
    coverFileName: 'photo_2026-11-25_12-30-00.jpg'
  },

  // CONTRACTS
  {
    id: 8,
    folder: path.join('CONTRACTS', 'مجلد جديد'),
    destSub: path.join('contracts', 'album-1'),
    webPath: 'contracts/album-1',
    category: 'CONTRACTS',
    tag: 'عقد قران · Royal Katb Ktab Table',
    title: 'Regal Katb Ktab Signing Sanctuary',
    place: 'Khormaksar Waterfront · Aden',
    price: 'Bespoke Design',
    description: 'Royal marriage contract ceremony suite with an ornate signing desk, Quran presentation stand, heirloom mirror console, and white floral arrangements.',
    coverFileName: 'main1.jpg'
  },
  {
    id: 9,
    folder: path.join('CONTRACTS', 'مجلد جديد (4)'),
    destSub: path.join('contracts', 'album-2'),
    webPath: 'contracts/album-2',
    category: 'CONTRACTS',
    tag: 'عقد قران · Classic White & Gold Salon',
    title: 'Ivory Elegance Marriage Contract Table',
    place: 'Aden, Yemen',
    price: 'Custom Styling',
    description: 'Pure ivory and gold ceremony salon with tailored seating, calligraphic contract folder, candelabra lighting, and fragrant jasmine blooms.',
    coverFileName: 'main_wh.jpg'
  },
  {
    id: 10,
    folder: path.join('CONTRACTS', 'مجلد جديد (5)'),
    destSub: path.join('contracts', 'album-3'),
    webPath: 'contracts/album-3',
    category: 'CONTRACTS',
    tag: 'عقد قران · Warm Amber & Wood Suite',
    title: 'Warm Walnut & Antique Rose Ceremony Desk',
    place: 'Crater · Aden',
    price: 'Custom Package',
    description: 'Sophisticated signing suite incorporating rich warm tones, handcrafted wooden console, velvet document folders, and lush rose garlands.',
    coverFileName: 'main_brown.jpg'
  },
  {
    id: 11,
    folder: path.join('CONTRACTS', 'مجلد جديد (6)'),
    destSub: path.join('contracts', 'album-4'),
    webPath: 'contracts/album-4',
    category: 'CONTRACTS',
    tag: 'عقد قران · Mirror & Crystal Table',
    title: 'Luminous Crystal Marriage Pavilion',
    place: 'Khormaksar · Aden',
    price: 'Bespoke Design',
    description: 'Crystal candelabras, beveled mirror tabletop, and fragrant white florals create an enchanting ambiance for the sacred contract signing.',
    coverFileName: 'main_white.jpg'
  },

  // CELEBRATIONS
  {
    id: 12,
    folder: 'CELEBRATIONS',
    destSub: path.join('celebrations', 'album-1'),
    webPath: 'celebrations/album-1',
    category: 'CELEBRATIONS',
    tag: 'حفلات · Velvet Red Celebration Stage',
    title: 'Crimson Velvet & Gilded Soirée Stage',
    place: 'Private Venue · Aden',
    price: 'Bespoke Styling',
    description: 'Dramatic celebration stage featuring deep crimson velvet drapes, cascading red roses, golden plinths, and warm ambient soirée lighting.',
    coverFileName: 'main_red.jpg'
  }
];

const generatedEvents = [];

for (const album of albumDefs) {
  const srcDir = path.join(srcRoot, album.folder);
  const destDir = path.join(destRoot, album.destSub);
  fs.mkdirSync(destDir, { recursive: true });

  const files = fs.readdirSync(srcDir).filter(f => f.match(/\.(jpg|jpeg|png|webp)$/i));

  let coverName = album.coverFileName;
  if (!files.includes(coverName)) {
    coverName = files[0];
  }

  const albumUrls = [];

  // Copy cover
  const coverSrc = path.join(srcDir, coverName);
  const coverDest = path.join(destDir, coverName);
  fs.copyFileSync(coverSrc, coverDest);
  const coverUrl = '/events/' + album.webPath + '/' + encodeURIComponent(coverName);
  albumUrls.push(coverUrl);

  // Copy remaining files
  for (const f of files) {
    if (f === coverName) continue;
    const fSrc = path.join(srcDir, f);
    const fDest = path.join(destDir, f);
    fs.copyFileSync(fSrc, fDest);
    const url = '/events/' + album.webPath + '/' + encodeURIComponent(f);
    albumUrls.push(url);
  }

  generatedEvents.push({
    id: album.id,
    category: album.category,
    tag: album.tag,
    date: 'LOREN SIGNATURE',
    title: album.title,
    place: album.place,
    price: album.price,
    coverImage: coverUrl,
    image: coverUrl,
    album: albumUrls,
    images: albumUrls,
    description: album.description,
    status: 'published'
  });
}

console.log('Successfully organized ' + generatedEvents.length + ' event albums!');
const totalPhotos = generatedEvents.reduce((acc, e) => acc + e.album.length, 0);
console.log('Total photos copied:', totalPhotos);

fs.writeFileSync('generated_events.json', JSON.stringify(generatedEvents, null, 2));
