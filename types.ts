export interface Category {
  id: string;
  name: string;
  slug: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  categoryId: string;
  image: string;
  soldCount: number;
  createdAt: string; // ISO Date string
  rating: number;
}
