
import React, { useState } from 'react';
import { Product, Category } from '../types';

interface MenuGridProps {
  products: Product[];
  onAddItem: (product: Product) => void;
}

const ProductCard: React.FC<{ product: Product; onAddItem: (product: Product) => void }> = ({ product, onAddItem }) => {
  const isLowStock = product.stock < 10;
  const isOutOfStock = product.stock <= 0;

  return (
    <div
      className={`relative rounded-lg shadow-lg overflow-hidden transition-transform duration-200 transform hover:scale-105 ${isOutOfStock ? 'cursor-not-allowed bg-gray-700' : 'cursor-pointer bg-gray-700'}`}
      onClick={() => !isOutOfStock && onAddItem(product)}
    >
      <img src={product.imageUrl} alt={product.name} className="w-full h-32 object-cover" />
      {isOutOfStock && (
        <div className="absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center">
          <span className="text-white font-bold text-lg">Out of Stock</span>
        </div>
      )}
      <div className="p-3">
        <h3 className="font-semibold text-sm truncate text-white">{product.name}</h3>
        <p className="text-emerald-400 font-bold text-lg">${product.price.toFixed(2)}</p>
      </div>
      {isLowStock && !isOutOfStock && (
        <div className="absolute top-2 right-2 bg-yellow-500 text-black text-xs font-bold px-2 py-1 rounded">
          Low Stock
        </div>
      )}
    </div>
  );
};

const MenuGrid: React.FC<MenuGridProps> = ({ products, onAddItem }) => {
  const [selectedCategory, setSelectedCategory] = useState<Category | 'all'>('all');

  const categories = ['all', ...Object.values(Category)];
  
  const filteredProducts = selectedCategory === 'all'
    ? products
    : products.filter(p => p.category === selectedCategory);

  return (
    <div className="flex flex-col h-full">
      <div className="mb-4 flex flex-wrap gap-2">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat as Category | 'all')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${
              selectedCategory === cat
                ? 'bg-emerald-500 text-white'
                : 'bg-gray-600 text-gray-200 hover:bg-gray-500'
            }`}
          >
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </button>
        ))}
      </div>
      <div className="flex-grow overflow-y-auto pr-2">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-4">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} onAddItem={onAddItem} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default MenuGrid;
