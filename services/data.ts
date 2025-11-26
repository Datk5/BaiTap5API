import { Category, Product } from '../types';

export const CATEGORIES: Category[] = [
  { id: 'c1', name: 'Điện thoại', slug: 'dien-thoai' },
  { id: 'c2', name: 'Laptop', slug: 'laptop' },
  { id: 'c3', name: 'Đồng hồ', slug: 'dong-ho' },
  { id: 'c4', name: 'Tai nghe', slug: 'tai-nghe' },
  { id: 'c5', name: 'Phụ kiện', slug: 'phu-kien' },
];

const NOW = new Date();
const ONE_DAY = 24 * 60 * 60 * 1000;

// Helper to create date relative to now
const daysAgo = (days: number) => new Date(NOW.getTime() - days * ONE_DAY).toISOString();

export const PRODUCTS: Product[] = [
  // Phones
  { id: 'p1', name: 'iPhone 15 Pro Max', price: 34990000, categoryId: 'c1', image: 'https://picsum.photos/400/400?random=1', soldCount: 1200, createdAt: daysAgo(2), rating: 4.8 },
  { id: 'p2', name: 'Samsung Galaxy S24 Ultra', price: 31990000, categoryId: 'c1', image: 'https://picsum.photos/400/400?random=2', soldCount: 850, createdAt: daysAgo(10), rating: 4.7 },
  { id: 'p3', name: 'Xiaomi 14', price: 22990000, categoryId: 'c1', image: 'https://picsum.photos/400/400?random=3', soldCount: 500, createdAt: daysAgo(1), rating: 4.5 },
  { id: 'p4', name: 'OPPO Find N3 Flip', price: 19990000, categoryId: 'c1', image: 'https://picsum.photos/400/400?random=4', soldCount: 300, createdAt: daysAgo(20), rating: 4.6 },
  
  // Laptops
  { id: 'p5', name: 'MacBook Air M2', price: 24990000, categoryId: 'c2', image: 'https://picsum.photos/400/400?random=5', soldCount: 2000, createdAt: daysAgo(60), rating: 4.9 },
  { id: 'p6', name: 'Dell XPS 13', price: 29990000, categoryId: 'c2', image: 'https://picsum.photos/400/400?random=6', soldCount: 150, createdAt: daysAgo(3), rating: 4.4 },
  { id: 'p7', name: 'Asus ROG Zephyrus', price: 45990000, categoryId: 'c2', image: 'https://picsum.photos/400/400?random=7', soldCount: 400, createdAt: daysAgo(5), rating: 4.8 },
  { id: 'p8', name: 'Lenovo ThinkPad X1', price: 38990000, categoryId: 'c2', image: 'https://picsum.photos/400/400?random=8', soldCount: 120, createdAt: daysAgo(40), rating: 4.7 },
  
  // Watches
  { id: 'p9', name: 'Apple Watch Series 9', price: 10990000, categoryId: 'c3', image: 'https://picsum.photos/400/400?random=9', soldCount: 3000, createdAt: daysAgo(15), rating: 4.8 },
  { id: 'p10', name: 'Samsung Galaxy Watch 6', price: 6990000, categoryId: 'c3', image: 'https://picsum.photos/400/400?random=10', soldCount: 1800, createdAt: daysAgo(4), rating: 4.5 },
  { id: 'p11', name: 'Garmin Fenix 7', price: 17990000, categoryId: 'c3', image: 'https://picsum.photos/400/400?random=11', soldCount: 200, createdAt: daysAgo(100), rating: 4.9 },

  // Headphones
  { id: 'p12', name: 'Sony WH-1000XM5', price: 6490000, categoryId: 'c4', image: 'https://picsum.photos/400/400?random=12', soldCount: 900, createdAt: daysAgo(8), rating: 4.7 },
  { id: 'p13', name: 'AirPods Pro 2', price: 5990000, categoryId: 'c4', image: 'https://picsum.photos/400/400?random=13', soldCount: 5000, createdAt: daysAgo(45), rating: 4.8 },
  { id: 'p14', name: 'Sennheiser Momentum 4', price: 7990000, categoryId: 'c4', image: 'https://picsum.photos/400/400?random=14', soldCount: 150, createdAt: daysAgo(2), rating: 4.6 },

  // Accessories
  { id: 'p15', name: 'Anker Charger 65W', price: 890000, categoryId: 'c5', image: 'https://picsum.photos/400/400?random=15', soldCount: 10000, createdAt: daysAgo(120), rating: 4.8 },
  { id: 'p16', name: 'Logitech MX Master 3S', price: 2490000, categoryId: 'c5', image: 'https://picsum.photos/400/400?random=16', soldCount: 2200, createdAt: daysAgo(5), rating: 4.9 },
  { id: 'p17', name: 'Bàn phím Keychron K2', price: 1890000, categoryId: 'c5', image: 'https://picsum.photos/400/400?random=17', soldCount: 800, createdAt: daysAgo(30), rating: 4.7 },
  { id: 'p18', name: 'Chuột Gaming Razer', price: 1290000, categoryId: 'c5', image: 'https://picsum.photos/400/400?random=18', soldCount: 300, createdAt: daysAgo(1), rating: 4.5 },
  { id: 'p19', name: 'Hub USB-C HyperDrive', price: 2100000, categoryId: 'c5', image: 'https://picsum.photos/400/400?random=19', soldCount: 400, createdAt: daysAgo(6), rating: 4.4 },
  { id: 'p20', name: 'Ba lô công nghệ', price: 950000, categoryId: 'c5', image: 'https://picsum.photos/400/400?random=20', soldCount: 150, createdAt: daysAgo(10), rating: 4.3 },
];
