
import express from 'express';
import cors from 'cors';
import jwt from 'jsonwebtoken';      
import bcrypt from 'bcryptjs';     
const app = express();
const PORT = 3001;
const JWT_SECRET = 'DAY_LA_KHOA_BI_MAT_CUA_BAN'; 

// --- Dữ liệu giả lập cho Người dùng ---
const USERS = [
  { 
    id: 'u1', 
    username: 'admin', 
    // Mật khẩu '123456' đã được mã hóa bằng bcryptjs
    password: '$2a$10$w4rO37e/2lFz8/Gv6rN0z.W.7lRz8/yF8qF9lKz6' 
  },
  { 
    id: 'u2', 
    username: 'user', 
    password: '$2a$10$w4rO37e/2lFz8/Gv6rN0z.W.7lRz8/yF8qF9lKz6' 
  },
];
const authenticateToken = (req, res, next) => {
  // Lấy Token từ header 'Authorization' (Bearer <token>)
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; 

  if (token == null) {
    // 401: Unauthorized (Không có Token)
    return res.status(401).json({ message: 'Không tìm thấy Token. Vui lòng đăng nhập.' });
  }

  // Xác thực Token
  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      // 403: Forbidden (Token không hợp lệ hoặc đã hết hạn)
      return res.status(403).json({ message: 'Token không hợp lệ hoặc đã hết hạn.' });
    }
    req.user = user; // Lưu thông tin người dùng đã giải mã vào request
    next(); // Cho phép request tiếp tục
  });
};

// Enable CORS for frontend access
app.use(cors());

// --- Mock Data ---

const CATEGORIES = [
  { id: 'c1', name: 'Điện thoại', slug: 'dien-thoai' },
  { id: 'c2', name: 'Laptop', slug: 'laptop' },
  { id: 'c3', name: 'Đồng hồ', slug: 'dong-ho' },
  { id: 'c4', name: 'Tai nghe', slug: 'tai-nghe' },
  { id: 'c5', name: 'Phụ kiện', slug: 'phu-kien' },
];

const NOW = new Date();
const ONE_DAY = 24 * 60 * 60 * 1000;
const daysAgo = (days) => new Date(NOW.getTime() - days * ONE_DAY).toISOString();

const PRODUCTS = [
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

// --- APIs ---

// 1. Hiển thị tất cả danh mục của đề tài
app.get('/api/categories', (req, res) => {
  res.json(CATEGORIES);
});

// 2. Hiển thị tất cả sản phẩm theo từng danh mục
app.get('/api/products', (req, res) => {
  const { categoryId } = req.query;
  
  if (!categoryId || categoryId === 'all') {
    return res.json(PRODUCTS);
  }
  
  const filtered = PRODUCTS.filter(p => p.categoryId === categoryId);
  res.json(filtered);
});

// 3. Hiển thị 10 sản phẩm có số lượng bán nhiều nhất
app.get('/api/products/best-sellers', (req, res) => {
  const sorted = [...PRODUCTS].sort((a, b) => b.soldCount - a.soldCount);
  res.json(sorted.slice(0, 10));
});

// 4. Hiển thị 10 sản phẩm được tạo <=7 ngày
app.get('/api/products/new-arrivals', (req, res) => {
  const now = new Date();
  const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

  const newProducts = PRODUCTS.filter(p => {
    const productDate = new Date(p.createdAt);
    return productDate >= sevenDaysAgo;
  });

  // Sort by newest first
  const sortedNew = newProducts
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 10);
    
  res.json(sortedNew);
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
