
import React, { useEffect, useState } from 'react';
import { Category, Product } from './types';
import * as api from './services/api';
import { ProductCard } from './components/ProductCard';
import { CategoryPills } from './components/CategoryPills';
import { ShoppingBag, Search, Menu, Zap, TrendingUp, Clock, AlertCircle } from 'lucide-react';

const App: React.FC = () => {
  // State for data
  const [categories, setCategories] = useState<Category[]>([]);
  const [bestSellers, setBestSellers] = useState<Product[]>([]);
  const [newArrivals, setNewArrivals] = useState<Product[]>([]);
  const [categoryProducts, setCategoryProducts] = useState<Product[]>([]);
  
  // State for UI
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('all');
  const [loading, setLoading] = useState(true);
  const [loadingCategory, setLoadingCategory] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Initial Data Fetch
  useEffect(() => {
    const initData = async () => {
      try {
        const [cats, best, news, allProds] = await Promise.all([
          api.fetchCategories(),
          api.fetchBestSellers(),
          api.fetchNewArrivals(),
          api.fetchProductsByCategory('all')
        ]);
        
        setCategories(cats);
        setBestSellers(best);
        setNewArrivals(news);
        setCategoryProducts(allProds);
      } catch (err) {
        console.error("Failed to fetch initial data", err);
        setError("Không thể kết nối đến máy chủ. Hãy chắc chắn rằng bạn đã chạy server NodeJS.");
      } finally {
        setLoading(false);
      }
    };

    initData();
  }, []);

  // Handle Category Change
  const handleCategoryChange = async (id: string) => {
    setSelectedCategoryId(id);
    setLoadingCategory(true);
    try {
      const products = await api.fetchProductsByCategory(id);
      setCategoryProducts(products);
    } catch (err) {
      console.error("Failed to fetch category products", err);
    } finally {
      setLoadingCategory(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-slate-900"></div>
          <p className="text-slate-500 text-sm">Đang tải dữ liệu cửa hàng...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
        <div className="bg-white p-8 rounded-xl shadow-lg border border-red-100 max-w-md text-center">
          <div className="flex justify-center mb-4">
            <AlertCircle className="text-red-500 h-12 w-12" />
          </div>
          <h2 className="text-xl font-bold text-slate-800 mb-2">Lỗi Kết Nối</h2>
          <p className="text-slate-600 mb-6">{error}</p>
          <div className="bg-slate-100 p-4 rounded-lg text-left text-sm font-mono text-slate-700 space-y-2">
            <p className="font-bold border-b border-slate-200 pb-2 mb-2">Hướng dẫn chạy server:</p>
            <p>1. <span className="text-blue-600">npm install</span> express cors</p>
            <p>2. <span className="text-blue-600">node</span> server.js</p>
            <p className="text-xs text-slate-500 mt-2 italic">Server sẽ chạy tại http://localhost:3001</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navbar */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2">
              <div className="bg-blue-600 text-white p-2 rounded-lg">
                <ShoppingBag size={20} />
              </div>
              <span className="font-bold text-xl text-slate-800 tracking-tight">TechStore VN</span>
            </div>
            
            <div className="hidden md:flex flex-1 max-w-lg mx-8">
              <div className="relative w-full">
                <input 
                  type="text" 
                  placeholder="Tìm kiếm sản phẩm..." 
                  className="w-full pl-10 pr-4 py-2 rounded-full border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                />
                <Search className="absolute left-3 top-2.5 text-slate-400" size={18} />
              </div>
            </div>

            <button className="p-2 text-slate-600 hover:bg-slate-100 rounded-full">
              <Menu size={24} />
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
        
        {/* Section 1: New Arrivals (API: fetchNewArrivals) */}
        <section>
          <div className="flex items-center gap-2 mb-6">
            <Clock className="text-blue-500" size={24} />
            <h2 className="text-2xl font-bold text-slate-800">Sản phẩm mới về</h2>
            <span className="ml-2 text-xs font-medium px-2 py-1 bg-blue-100 text-blue-700 rounded-full">
              &le; 7 ngày
            </span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {newArrivals.map(product => (
              <ProductCard key={product.id} product={product} badge="new" />
            ))}
          </div>
        </section>

        {/* Section 2: Best Sellers (API: fetchBestSellers) */}
        <section className="bg-white -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 py-10 border-y border-slate-200">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <TrendingUp className="text-orange-500" size={24} />
                <h2 className="text-2xl font-bold text-slate-800">Top bán chạy nhất</h2>
              </div>
              <a href="#" className="text-sm font-medium text-blue-600 hover:text-blue-800">Xem tất cả &rarr;</a>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
              {bestSellers.map(product => (
                <ProductCard key={product.id} product={product} badge="hot" />
              ))}
            </div>
          </div>
        </section>

        {/* Section 3: Categories & Browse (API: fetchCategories & fetchProductsByCategory) */}
        <section>
          <div className="flex items-center gap-2 mb-6">
            <Zap className="text-purple-500" size={24} />
            <h2 className="text-2xl font-bold text-slate-800">Khám phá sản phẩm</h2>
          </div>
          
          <CategoryPills 
            categories={categories} 
            selectedCategoryId={selectedCategoryId} 
            onSelect={handleCategoryChange} 
          />

          <div className="mt-6 min-h-[300px]">
            {loadingCategory ? (
              <div className="flex justify-center py-20">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-slate-900"></div>
              </div>
            ) : (
              <>
                {categoryProducts.length > 0 ? (
                  <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
                    {categoryProducts.map(product => (
                      <ProductCard key={product.id} product={product} badge={null} />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-20 text-slate-500">
                    Không tìm thấy sản phẩm nào trong danh mục này.
                  </div>
                )}
              </>
            )}
          </div>
        </section>

      </main>

      <footer className="bg-white border-t border-slate-200 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <p className="text-center text-slate-500 text-sm">
            © 2024 TechStore VN. Demo Application.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
