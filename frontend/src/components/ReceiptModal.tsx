import React from 'react';
import { Receipt } from '../types';
import { formatCurrency } from '../utils/currency';

interface ReceiptModalProps {
  receipt: Receipt;
  onClose: () => void;
}

export function ReceiptModal({ receipt, onClose }: ReceiptModalProps) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-green-600">Order Complete!</h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600"
              aria-label="Close receipt"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          <div className="border-b border-gray-200 pb-4 mb-4">
            <p className="text-sm text-gray-600">Receipt ID: {receipt.id}</p>
            <p className="text-sm text-gray-600">
              Date: {new Date(receipt.timestamp).toLocaleDateString()}
            </p>
            <p className="text-sm text-gray-600">Customer: {receipt.customerName}</p>
            <p className="text-sm text-gray-600">Email: {receipt.customerEmail}</p>
          </div>
          
          <div className="space-y-3 mb-4">
            <h3 className="font-semibold">Items Purchased:</h3>
            {receipt.items.map((item) => (
              <div key={item.id} className="flex justify-between text-sm">
                <span>{item.name} × {item.qty}</span>
                <span>{formatCurrency(item.lineTotal)}</span>
              </div>
            ))}
          </div>
          
          <div className="border-t border-gray-200 pt-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span>Subtotal</span>
              <span>{formatCurrency(receipt.subtotal)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Tax</span>
              <span>{formatCurrency(receipt.tax)}</span>
            </div>
            <div className="flex justify-between font-semibold text-lg border-t pt-2">
              <span>Total</span>
              <span>{formatCurrency(receipt.total)}</span>
            </div>
          </div>
          
          <div className="mt-6 flex space-x-3">
            <button onClick={onClose} className="btn-primary flex-1">
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}