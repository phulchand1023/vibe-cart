import React, { useState } from 'react';
import { Product } from '../types';
import { useCart } from '../state/CartContext';
import { formatCurrency } from '../utils/currency';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart, loading } = useCart();
  const [qty, setQty] = useState(1);

  const handleAddToCart = async () => {
    await addToCart(product.id, qty);
    setQty(1);
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <div className="aspect-w-1 aspect-h-1 bg-gray-200 flex items-center justify-center h-48">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />
        ) : (
          <div className="text-gray-400 text-4xl">📦</div>
        )}
      </div>
      
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">{product.name}</h3>
        <p className="text-2xl font-bold text-blue-600 mb-4">
          {formatCurrency(product.price)}
        </p>
        
        <div className="flex items-center space-x-2">
          <label htmlFor={`qty-${product.id}`} className="sr-only">
            Quantity
          </label>
          <select
            id={`qty-${product.id}`}
            value={qty}
            onChange={(e) => setQty(Number(e.target.value))}
            className="border border-gray-300 rounded-md px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {[1, 2, 3, 4, 5].map(num => (
              <option key={num} value={num}>{num}</option>
            ))}
          </select>
          
          <button
            onClick={handleAddToCart}
            disabled={loading}
            className="btn-primary flex-1"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}