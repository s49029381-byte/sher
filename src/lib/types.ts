export interface Car {
  id: string;
  name: string;
  brand: string;
  body_type: string;
  model_year: number;
  price: number;
  fuel_type: string;
  transmission: string;
  seats: number;
  km_driven: number;
  condition: string;
  image_url: string;
  description: string | null;
  featured: boolean;
  created_at: string;
}

export const BUYING_METHODS = [
  'Full Payment',
  'Car Loan / EMI',
  'Exchange Your Old Car',
  'Book a Test Drive',
  'General',
] as const;

export type BuyingMethod = (typeof BUYING_METHODS)[number];
