import React from 'react';
import { Cart } from '../types';
import { formatCurrency } from '../utils/currency';

interface CartSummaryProps {
  cart: Cart;
  showCheckoutButton?: boolean;
  onCheckout?: () => void;
  loading?: boolean;
}

export function CartSummary({ cart, showCheckoutButton = false, onCheckout, loading = false }: CartSummaryProps) {
  return (
    <div className="bg-gray-50 rounded-lg p-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">Order Summary</h2>
      
      <div className="space-y-2">
        <div className="flex justify-between">
          <span className="text-gray-600">Subtotal</span>
          <span className="font-medium">{formatCurrency(cart.subtotal)}</span>
        </div>
        
        <div className="flex justify-between">
          <span className="text-gray-600">Tax</span>
          <span className="font-medium">{formatCurrency(cart.tax)}</span>
        </div>
        
        <div className="border-t border-gray-200 pt-2">
          <div className="flex justify-between">
            <span className="text-lg font-semibold">Total</span>
            <span className="text-lg font-semibold">{formatCurrency(cart.total)}</span>
          </div>
        </div>
      </div>
      
      {showCheckoutButton && (
        <button
          onClick={onCheckout}
          disabled={loading || cart.items.length === 0}
          className="btn-primary w-full mt-6"
        >
          {loading ? 'Processing...' : 'Proceed to Checkout'}
        </button>
      )}
    </div>
  );
}