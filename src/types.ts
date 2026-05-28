export interface Property {
  id: string;
  title: string;
  description: string;
  priceMonthly: number;
  currency: 'UGX' | 'USD';
  neighborhood: 'Kololo' | 'Naguru' | 'Nakasero' | 'Muyenga' | 'Munyonyo' | 'Bugolobi';
  propertyType: 'Apartment' | 'House' | 'Townhouse' | 'Penthouse' | 'Commercial' | 'Office' | 'Retail';
  bedrooms: number;
  bathrooms: number;
  squareMeters: number;
  imageUrls: string[];
  amenities: string[];
  isFeatured: boolean;
  isAvailable: boolean;
  createdAt: string;
}

export interface Message {
  id: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  message: string;
  createdAt: string;
}

export interface InquiryForm {
  fullName: string;
  email: string;
  phoneNumber: string;
  propertyId?: string;
  message: string;
}
