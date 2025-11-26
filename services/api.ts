
import { Category, Product } from '../types';

const API_URL = 'http://localhost:3001/api';

// Helper to handle fetch errors
const fetchJson = async (url: string) => {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to fetch ${url}: ${response.statusText}`);
  }
  return response.json();
};

// 1. Hiển thị tất cả danh mục của đề tài
export const fetchCategories = async (): Promise<Category[]> => {
  return fetchJson(`${API_URL}/categories`);
};

// 2. Hiển thị tất cả sản phẩm theo từng danh mục
export const fetchProductsByCategory = async (categoryId: string): Promise<Product[]> => {
  const query = categoryId === 'all' ? '' : `?categoryId=${categoryId}`;
  return fetchJson(`${API_URL}/products${query}`);
};

// 3. Hiển thị 10 sản phẩm có số lượng bán nhiều nhất
export const fetchBestSellers = async (): Promise<Product[]> => {
  return fetchJson(`${API_URL}/products/best-sellers`);
};

// 4. Hiển thị 10 sản phẩm được tạo <=7 ngày
export const fetchNewArrivals = async (): Promise<Product[]> => {
  return fetchJson(`${API_URL}/products/new-arrivals`);
};
