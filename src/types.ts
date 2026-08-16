export interface Product {
  id: string;
  name: string;
  category: 'pastry' | 'tart' | 'cake' | 'bread' | 'korean-cake';
  price: number;
  description: string;
  longDescription?: string;
  imageUrl: string;
  tags?: string[];
  isSignature?: boolean;
  isKoreanCake?: boolean;
  visualNote?: string;
  weightOptions?: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'all' | 'korean-cakes' | 'pastries' | 'cafe' | 'packaging';
  imageUrl: string;
  caption: string;
  aspect: 'square' | 'tall' | 'wide';
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  location?: string;
  rating: number;
}

export interface CustomCakeConfig {
  shape: 'round' | 'heart' | 'square';
  color: 'ivory' | 'dusty-pink' | 'soft-lavender' | 'baby-blue' | 'butter-yellow' | 'peach';
  pipingStyle: 'vintage-ribbon' | 'classic-shell' | 'pearl-border' | 'minimal-smooth';
  toppings: 'fresh-strawberries' | 'sweet-cherries' | 'edible-bows' | 'minimal-petals';
  customText: string;
  size: '0.5kg' | '1kg' | '2kg';
  occasion: string;
  date: string;
}
