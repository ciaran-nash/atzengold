export type City = 'Franconia' | 'Berlin';
export type Language = 'de' | 'en' | 'de-BY';
export type BeerType = 'hell' | 'dunkel' | 'alkoholfrei';

export interface BeerStock {
  id: BeerType;
  name: string;
  stockLevel: 'full' | 'low' | 'empty';
}

export interface Venue {
  id: string;
  name: string;
  city: City;
  type: 'Kneipe' | 'Späti' | 'Biergarten' | 'Bar';
  address: string;
  district: string;
  amenities: {
    outdoor: boolean;
    dogFriendly: boolean;
    food: boolean;
  };
  stockLevel: 'full' | 'low' | 'empty'; // Legacy single stock level for backwards-compatibility or general indicator
  beers: BeerStock[]; // Multi-beer stock level tracking for the real-time system
  lastUpdated: string;
  coordinates: { x: number; y: number; z: number }; // Relative stylized 3D map coordinates
}

export interface MerchItem {
  id: string;
  name: string;
  price: number;
  promoPrice?: number;
  image: string;
  description: string;
  category: 'Apparel' | 'Drinkware' | 'Accessory';
  sizes?: string[];
  inStock: boolean;
}

export interface CartItem {
  item: MerchItem;
  quantity: number;
  selectedSize?: string;
}

export interface StoryNode {
  id: number;
  year: string;
  title: string;
  titleEn: string;
  text: string;
  textEn: string;
  tagline: string;
  taglineEn: string;
  image: string;
}
