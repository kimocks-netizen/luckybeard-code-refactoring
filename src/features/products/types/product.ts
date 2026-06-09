export interface Product {
  id: string;
  name: string;
  sku: string;
  description: string;
  price: number;
  salePrice?: number;
  currency: string;
  stock: number;
  images: string[];
  rating: number;
  reviewCount: number;
  category: string;
  tags: string[];
}