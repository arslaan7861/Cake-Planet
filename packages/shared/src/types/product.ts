export type ProductTier = 'SIGNATURE' | 'BESPOKE_TIER' | 'VIENNOISERIE' | 'CONFECTION';

export interface ProductWeightOption {
  weightKg: number;
  price: number;
  servings: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  tier: ProductTier;
  category: string;
  isEggless: boolean;
  basePrice: number;
  currency: 'INR' | 'AED' | 'GBP';
  imageUrl: string;
  availableCities: string[];
  weightOptions: ProductWeightOption[];
  flavorNotes: string[];
}
