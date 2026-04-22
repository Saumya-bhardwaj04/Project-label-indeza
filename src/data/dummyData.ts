// Dummy product data for homepage
export interface Product {
  id: string;
  name: string;
  price: number;
  mrp: number;
  image: string;
  image2: string;
  category: string;
  badge?: 'new' | 'sale' | 'bestseller';
  colors: string[];
  sizes: string[];
}

const uploadedPhotos = [
  '/photos/look-1.jpeg',
  '/photos/look-2.jpeg',
  '/photos/look-3.jpeg',
  '/photos/look-4.jpeg',
  '/photos/look-5.jpeg',
];

const photoAt = (index: number) => uploadedPhotos[index % uploadedPhotos.length];

export const dummyProducts: Product[] = [
  {
    id: '1',
    name: 'Dusty Rose Wrap Dress',
    price: 2499,
    mrp: 3200,
    image: photoAt(0),
    image2: photoAt(1),
    category: 'Dresses',
    badge: 'new',
    colors: ['#E8BCB9', '#6B2737', '#FAF7F2'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
  },
  {
    id: '2',
    name: 'Ivory Linen Co-ord Set',
    price: 3499,
    mrp: 4500,
    image: photoAt(2),
    image2: photoAt(3),
    category: 'Co-ords',
    badge: 'sale',
    colors: ['#FAF7F2', '#E8BCB9'],
    sizes: ['S', 'M', 'L'],
  },
  {
    id: '3',
    name: 'Burgundy Halter Top',
    price: 1299,
    mrp: 1800,
    image: photoAt(4),
    image2: photoAt(0),
    category: 'Tops',
    badge: 'new',
    colors: ['#6B2737', '#2C2C2C'],
    sizes: ['XS', 'S', 'M', 'L'],
  },
  {
    id: '4',
    name: 'Floral Maxi Dress',
    price: 3999,
    mrp: 5500,
    image: photoAt(1),
    image2: photoAt(2),
    category: 'Dresses',
    badge: 'bestseller',
    colors: ['#E8BCB9', '#888888'],
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    id: '5',
    name: 'Plum Resort Kaftan',
    price: 2799,
    mrp: 3800,
    image: photoAt(3),
    image2: photoAt(4),
    category: 'Resort Wear',
    badge: 'sale',
    colors: ['#7C3D52', '#E8BCB9'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
  },
  {
    id: '6',
    name: 'Beach Blossom Swimsuit',
    price: 1899,
    mrp: 2600,
    image: photoAt(0),
    image2: photoAt(1),
    category: 'Swimwear',
    badge: 'new',
    colors: ['#E05C5C', '#FAF7F2'],
    sizes: ['XS', 'S', 'M', 'L'],
  },
  {
    id: '7',
    name: 'Sage Linen Travel Set',
    price: 4299,
    mrp: 5800,
    image: photoAt(2),
    image2: photoAt(3),
    category: 'Travel Sets',
    colors: ['#888888', '#FAF7F2'],
    sizes: ['S', 'M', 'L'],
  },
  {
    id: '8',
    name: 'Rose Gold Midi Skirt',
    price: 2199,
    mrp: 2999,
    image: photoAt(4),
    image2: photoAt(0),
    category: 'Dresses',
    badge: 'sale',
    colors: ['#E8BCB9', '#D4948F'],
    sizes: ['XS', 'S', 'M', 'L'],
  },
];

export const categories = [
  { label: 'Dresses',     image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=320&q=80&fit=crop', slug: 'dresses' },
  { label: 'Swimwear',    image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=320&q=80&fit=crop', slug: 'swimwear' },
  { label: 'Co-ords',     image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=320&q=80&fit=crop', slug: 'coords' },
  { label: 'Resort Wear', image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=320&q=80&fit=crop&sat=-5', slug: 'resort-wear' },
  { label: 'Tops',        image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=320&q=80&fit=crop', slug: 'tops' },
  { label: 'Travel Sets', image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=320&q=80&fit=crop', slug: 'travel-sets' },
];

export const heroSlides = [
  {
    id: 1,
    image: photoAt(1),
    campaign: 'Breeze & Beyond',
    tagline: 'From sandy strolls to sunset soirées — vacation-ready fashion for every shore.',
    cta: 'Shop Collection',
    align: 'left',
  },
  {
    id: 2,
    image: photoAt(2),
    campaign: 'Wear the Story',
    tagline: 'Curated pieces that speak before you do. Elegance, redefined.',
    cta: 'New Arrivals',
    align: 'center',
  },
  {
    id: 3,
    image: photoAt(3),
    campaign: 'Summer Blooms',
    tagline: "Floral dreams and breezy silhouettes. The season's finest edit.",
    cta: 'Shop Summer',
    align: 'left',
  },
];

export const occasionTiles = [
  { label: 'Brunch',     image: photoAt(4), slug: 'brunch' },
  { label: 'Beach',      image: photoAt(0), slug: 'beach' },
  { label: 'Wedding',    image: photoAt(1), slug: 'wedding' },
  { label: 'Travel',     image: photoAt(2), slug: 'travel' },
  { label: 'Party Night',image: photoAt(3), slug: 'party-night' },
];

export const ugcImages = [
  photoAt(0),
  photoAt(1),
  photoAt(2),
  photoAt(3),
  photoAt(4),
  photoAt(0),
];
