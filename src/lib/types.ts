// Shared application types

export interface Brand {
  id: string;
  name: string;
  slug: string;
  logoUrl?: string | null;
  country?: string | null;
  description?: string | null;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  compareAt?: number | null;
  images: string; // JSON string of image URLs
  specs?: string | null; // JSON string of specs object
  stock: number;
  rating: number;
  reviewCount: number;
  featured: boolean;
  brand: Brand;
  category: Category;
}

export interface OrderItem {
  id: string;
  name: string;
  image?: string | null;
  price: number;
  quantity: number;
  product?: Product;
}

export interface Order {
  id: string;
  total: number;
  status: string;
  shippingName: string;
  shippingEmail: string;
  shippingAddress: string;
  shippingCity: string;
  shippingZip: string;
  shippingCountry: string;
  createdAt: string;
  items: OrderItem[];
}
