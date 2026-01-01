import { images } from './images';

export interface Lodge {
  id: string;
  name: string;
  tagline: string;
  description: string;
  pricePerNight: number;
  maxGuests: number;
  bedrooms: number;
  bathrooms: number;
  features: string[];
  amenities: string[];
  images: string[];
}

export const lodges: Record<string, Lodge> = {
  'sandstone-lodge': {
    id: 'sandstone-lodge',
    name: 'Sandstone Lodge',
    tagline: 'Family Luxury in Earth Tones',
    description: 'Sandstone Lodge captures the essence of the African savanna with its warm, earthy palette and expansive design. Built to accommodate families and groups, this lodge features spacious living areas that open onto sweeping verandas overlooking the golden plains. Every detail reflects the natural beauty of the surrounding landscape, from the locally sourced sandstone walls to the handcrafted wooden furnishings.',
    pricePerNight: 3500,
    maxGuests: 8,
    bedrooms: 4,
    bathrooms: 3,
    features: [
      'Panoramic savanna views',
      'Private veranda with outdoor seating',
      'Spacious open-plan living area',
      'Fully equipped kitchen',
      'Indoor and outdoor dining',
      'Fire pit for evening gatherings',
    ],
    amenities: [
      'Air conditioning',
      'Wi-Fi',
      'Safe',
      'Mini bar',
      'Tea and coffee facilities',
      'En-suite bathrooms',
      'Premium bedding and linens',
      'Complimentary toiletries',
      'Daily housekeeping',
      'Private chef available (additional cost)',
    ],
    images: images.lodges.sandstone,
  },
  'fish-eagle-lodge': {
    id: 'fish-eagle-lodge',
    name: 'Fish Eagle Lodge',
    tagline: 'Waterside Serenity and Birdwatching Paradise',
    description: 'Perched on the edge of a pristine waterway, Fish Eagle Lodge is a haven for nature lovers and bird enthusiasts. The gentle sounds of water and the calls of the African fish eagle create a symphony of tranquility. Large windows and outdoor decks provide uninterrupted views of the water, where wildlife comes to drink at dawn and dusk.',
    pricePerNight: 4200,
    maxGuests: 6,
    bedrooms: 3,
    bathrooms: 3,
    features: [
      'Waterfront location',
      'Private deck overlooking the river',
      'Floor-to-ceiling windows',
      'Outdoor shower',
      'Plunge pool',
      'Sunset viewing platform',
    ],
    amenities: [
      'Air conditioning',
      'Wi-Fi',
      'Safe',
      'Mini bar',
      'Tea and coffee facilities',
      'En-suite bathrooms with luxury fixtures',
      'Premium bedding and linens',
      'Complimentary toiletries',
      'Daily housekeeping',
      'Binoculars and bird identification guides',
      'Canoe access (seasonal)',
    ],
    images: images.lodges.fishEagle,
  },
  'rock-lodge': {
    id: 'rock-lodge',
    name: 'Rock Lodge',
    tagline: 'Intimate Luxury in Ancient Stone',
    description: 'Rock Lodge is our most exclusive retreat, built seamlessly into ancient rock formations that have stood for millennia. This intimate sanctuary offers unparalleled privacy and romance, making it the perfect choice for couples seeking a secluded escape. The architecture harmonizes with the natural rock, creating spaces that feel both ancient and luxuriously modern.',
    pricePerNight: 5800,
    maxGuests: 4,
    bedrooms: 2,
    bathrooms: 2,
    features: [
      'Built into natural rock formations',
      'Private infinity pool',
      'Secluded location',
      'Stargazing deck',
      'Outdoor bathtub',
      'Personal butler service',
    ],
    amenities: [
      'Climate control',
      'Wi-Fi',
      'Safe',
      'Premium bar selection',
      'Nespresso machine',
      'En-suite bathrooms with natural stone features',
      'King-size beds with luxury linens',
      'Spa-quality toiletries',
      'Twice-daily housekeeping',
      'In-room spa treatments available',
      'Private dining experiences',
      'Complimentary sundowner setup',
    ],
    images: images.lodges.rock,
  },
};

export function getLodge(id: string): Lodge | undefined {
  return lodges[id];
}

export function getAllLodges(): Lodge[] {
  return Object.values(lodges);
}
