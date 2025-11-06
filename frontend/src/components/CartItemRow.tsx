import React from 'react';
import { CartItem } from '../types';
import { useCart } from '../state/CartContext';
import { formatCurrency } from '../utils/currency';

interface CartItemRowProps {
  item: CartItem;
}

export function CartItemRow({ item }: CartItemRowProps) {
  const { addToCart, removeFromCart, loading } = useCart();

  const handleUpdateQty = async (newQty: number) => {
    if (newQty === 0) {
      await removeFromCart(item.id);
    } else {
      await addToCart(item.productId, newQty);
    }
  };

  const handleRemove = async () => {
    await removeFromCart(item.id);
  };

  return (
    <div className="flex items-center py-4 border-b border-gray-200">
      <div className="flex-1">
        <h3 className="text-lg font-medium text-gray-900">{item.name}</h3>
        <p className="text-gray-600">{formatCurrency(item.price)} each</p>
      </div>
      
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2">
          <button
            onClick={() => handleUpdateQty(item.qty - 1)}
            disabled={loading || item.qty <= 1}
            className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 disabled:opacity-50"
            aria-label="Decrease quantity"
          >
            -
          </button>
          
          <span className="w-8 text-center font-medium">{item.qty}</span>
          
          <button
            onClick={() => handleUpdateQty(item.qty + 1)}
            disabled={loading}
            className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 disabled:opacity-50"
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>
        
        <div className="text-lg font-semibold text-gray-900 w-20 text-right">
          {formatCurrency(item.lineTotal)}
        </div>
        
        <button
          onClick={handleRemove}
          disabled={loading}
          className="text-red-600 hover:text-red-800 p-1"
          aria-label="Remove item"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>
    </div>
  );
}