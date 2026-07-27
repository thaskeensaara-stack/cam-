export type MainCategoryGroup = 'cameras' | 'lenses' | 'lighting' | 'audio' | 'drones' | 'accessories' | 'studio';

export interface ShowcaseItem {
  id: string;
  name: string;
  brand: string;
  categoryGroup: MainCategoryGroup;
  subCategory: string;
  description: string;
  tagline: string;
  specs: { [key: string]: string };
  imageUrl: string;
  isFlagship?: boolean;
  badge?: string;
  highlights: string[];
}

export interface ProductCategory {
  id: string;
  title: string;
  subCategory: string;
  group: MainCategoryGroup;
  description: string;
  imageUrl: string;
  featuredBrand?: string;
}

export interface QuoteRequest {
  name: string;
  phone: string;
  email: string;
  city: string;
  organization?: string;
  categoryInterest: string;
  brandPreference: string;
  message?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  organization: string;
  quote: string;
  avatarUrl: string;
}
