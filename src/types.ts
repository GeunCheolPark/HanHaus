export const ListingType = {
  SHORT_TERM: 'short_term',
  LONG_TERM: 'long_term',
} as const;

export type ListingType = (typeof ListingType)[keyof typeof ListingType];

export interface Listing {
  id: number;
  title: string;
  city: string;
  district: string;
  price: number;
  type: ListingType;
  description: string;
  userId: number;
}

export interface LoginResponse {
  access_token: string;
}

export interface FilterState {
  city: string;
  type: ListingType | '';
  maxPrice: number;
}

export interface CreateListingForm {
  title: string;
  city: string;
  district: string;
  price: number | '';
  type: ListingType | '';
  description: string;
}
