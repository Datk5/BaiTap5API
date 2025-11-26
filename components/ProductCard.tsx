import React from 'react';
import { Product } from '../types';
import { Star, ShoppingCart } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  badge?: 'new' | 'hot' | null;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, badge }) => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
  };

  return (
    <div className="group bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 border border-slate-100 overflow-hidden flex flex-col h-full relative">
      {badge === 'new' && (
        <div className="absolute top-2 left-2 bg-blue-500 text-white text-xs font-bold px-2 py-1 rounded shadow-sm z-10">
          MỚI
        </div>
      )}
      {badge === 'hot' && (
        <div className="absolute top-2 left-2 bg-orange-500 text-white text-xs font-bold px-2 py-1 rounded shadow-sm z-10">
          BÁN CHẠY
        </div>
      )}
      
      <div className="relative aspect-square overflow-hidden bg-slate-50">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <button className="absolute bottom-3 right-3 bg-white p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity text-slate-700 hover:text-blue-600 hover:bg-slate-50">
          <ShoppingCart size={18} />
        </button>
      </div>

      <div className="p-4 flex flex-col flex-grow">
        <div className="flex items-center space-x-1 mb-1">
          <Star size={12} className="text-yellow-400 fill-yellow-400" />
          <span className="text-xs text-slate-500">{product.rating}</span>
          <span className="text-xs text-slate-400">•</span>
          <span className="text-xs text-slate-500">Đã bán {product.soldCount >= 1000 ? `${(product.soldCount/1000).toFixed(1)}k` : product.soldCount}</span>
        </div>
        
        <h3 className="font-medium text-slate-800 text-sm line-clamp-2 mb-2 flex-grow group-hover:text-blue-600 transition-colors">
          {product.name}
        </h3>
        
        <div className="mt-auto pt-2 border-t border-slate-50">
          <p className="text-red-600 font-bold text-base">
            {formatCurrency(product.price)}
          </p>
        </div>
      </div>
    </div>
  );
};
