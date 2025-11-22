export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  category: string;
  brand?: string;
  images: string[];
  thumbnail?: string;
  stock: number;
  sku: string;
  status: 'active' | 'inactive' | 'out_of_stock';
  rating?: number;
  reviewCount?: number;
  tags?: string[];
  createdAt: string;
  updatedAt: string;
}
