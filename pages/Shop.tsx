import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { Category, Product } from '../types';
import { Plus } from 'lucide-react';

const Shop = () => {
  const { products, addToCart } = useShop();
  const [selectedCategory, setSelectedCategory] = useState<Category | 'Todas'>('Todas');

  const filteredProducts = selectedCategory === 'Todas' 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  return (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-5xl font-hand font-bold text-kuma-brown">La Tiendita</h1>
        
        {/* Filter Chips */}
        <div className="flex flex-wrap justify-center gap-3">
          <button 
            onClick={() => setSelectedCategory('Todas')}
            className={`px-5 py-2 rounded-full font-hand text-xl font-bold border-2 transition transform hover:-translate-y-1 ${selectedCategory === 'Todas' ? 'bg-kuma-brown text-white border-kuma-brown' : 'bg-white text-gray-500 border-gray-200'}`}
          >
            Todo
          </button>
          {Object.values(Category).map(cat => (
            <button 
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2 rounded-full font-hand text-xl font-bold border-2 transition transform hover:-translate-y-1 ${selectedCategory === cat ? 'bg-kuma-peach text-kuma-brown border-kuma-peach' : 'bg-white text-gray-500 border-gray-200'}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} onAdd={() => addToCart(product)} />
        ))}
      </div>
    </div>
  );
};

const ProductCard: React.FC<{ product: Product, onAdd: () => void }> = ({ product, onAdd }) => {
  const isEmoji = !product.image.startsWith('http');

  return (
    <div className="bg-white p-3 pb-6 shadow-[3px_3px_10px_rgba(0,0,0,0.05)] hover:shadow-xl transition duration-300 group border border-gray-100 rotate-0 hover:-rotate-1 rounded-2xl">
        <div className="relative aspect-square overflow-hidden mb-4 border-b border-gray-100 rounded-xl bg-kuma-cream/30">
            {isEmoji ? (
                <div className="w-full h-full flex items-center justify-center text-[5rem] group-hover:scale-125 transition duration-500 cursor-default select-none">
                    {product.image}
                </div>
            ) : (
                <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition duration-700" />
            )}
            
            {product.customizable && (
                <span className="absolute bottom-2 right-2 bg-white/90 backdrop-blur font-hand font-bold px-3 py-1 text-md text-kuma-brown border border-gray-200 shadow-sm rounded-lg rotate-[-5deg] flex items-center gap-1">
                    ✏️ <span className="hidden md:inline">Edit</span>
                </span>
            )}
        </div>
        
        <div className="px-2 text-center">
            <h3 className="font-hand font-bold text-2xl text-kuma-brown leading-tight mb-1">{product.name}</h3>
            <p className="text-xs text-gray-400 font-sans uppercase tracking-wider mb-3">{product.category}</p>
            
            <div className="flex items-center justify-center gap-4">
                <span className="font-hand font-bold text-2xl text-kuma-brown/80">${product.price}</span>
                <button onClick={onAdd} className="bg-kuma-sage text-white w-10 h-10 rounded-full flex items-center justify-center hover:bg-kuma-brown transition shadow-md hover:scale-110 border-2 border-transparent hover:border-white">
                    <Plus className="w-6 h-6" />
                </button>
            </div>
        </div>
    </div>
  );
};

export default Shop;