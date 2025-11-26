import React from 'react';
import { Category } from '../types';

interface CategoryPillsProps {
  categories: Category[];
  selectedCategoryId: string;
  onSelect: (id: string) => void;
}

export const CategoryPills: React.FC<CategoryPillsProps> = ({ categories, selectedCategoryId, onSelect }) => {
  return (
    <div className="flex overflow-x-auto pb-4 gap-2 no-scrollbar">
      <button
        onClick={() => onSelect('all')}
        className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
          selectedCategoryId === 'all'
            ? 'bg-slate-900 text-white shadow-md'
            : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
        }`}
      >
        Tất cả
      </button>
      {categories.map((cat) => (
        <button
          key={cat.id}
          onClick={() => onSelect(cat.id)}
          className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
            selectedCategoryId === cat.id
              ? 'bg-slate-900 text-white shadow-md'
              : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
          }`}
        >
          {cat.name}
        </button>
      ))}
    </div>
  );
};
