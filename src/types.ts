export interface BusinessInfo {
  name: string;
  type: string;
  rating: number;
  reviewCount: number;
  address: string;
  locatedIn: string;
  plusCode: string;
  phone: string;
  phoneRaw: string;
  whatsappUrl: string;
  mapsUrl: string;
  services: string[];
  openingNotice: string;
  openingHours: {
    day: string;
    hours: string;
    isConfirmed: boolean;
  }[];
}

export type MenuCategoryType = 'all' | 'coffee' | 'tea' | 'cakes' | 'snacks' | 'fast-food' | 'drinks';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategoryType;
  categoryLabel: string;
  description: string;
  priceNote?: string;
  badge?: string;
  image: string;
  isAvailable: boolean;
  isFeatured?: boolean;
}

export interface ReviewItem {
  id: string;
  author: string;
  rating: number;
  source: string;
  highlight: string;
  comment: string;
  dateTag: string;
  categoryTag: 'Cakes' | 'Coffee' | 'Snacks' | 'Atmosphere' | 'Fast Food';
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'coffee' | 'cakes' | 'food' | 'atmosphere' | 'kigali';
  categoryLabel: string;
  image: string;
  caption: string;
}

export interface StoryStep {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  accentWord: string;
}

export interface OrderItem {
  item: MenuItem;
  quantity: number;
  notes?: string;
}

export interface ContactFormData {
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
}
