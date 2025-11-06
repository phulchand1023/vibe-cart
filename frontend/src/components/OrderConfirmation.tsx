import React from 'react';
import { Receipt } from '../types';
import { formatCurrency } from '../utils/currency';

interface OrderConfirmationProps {
  receipt: Receipt;
  onClose: () => void;
}

export function OrderConfirmation({ receipt, onClose }: OrderConfirmationProps) {
  console.log('OrderConfirmation component rendered with receipt:', receipt);
  
  if (!receipt) {
    console.log('No receipt provided to OrderConfirmation');
    return null;
  }
  
  const deliveryDate = new Date();
  deliveryDate.setDate(deliveryDate.getDate() + 3); // 3 days from now
  
  const estimatedDelivery = deliveryDate.toLocaleDateString('en-IN', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-lg w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-green-600 mb-2">Order Confirmed!</h2>
            <p className="text-gray-600">Thank you for your purchase. Your order has been successfully placed.</p>
          </div>
          
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <h3 className="font-semibold mb-3">Order Details</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Order ID:</span>
                <span className="font-mono">{receipt.id.slice(0, 8).toUpperCase()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Date:</span>
                <span>{new Date(receipt.timestamp).toLocaleDateString('en-IN')}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Customer:</span>
                <span>{receipt.customerName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Email:</span>
                <span>{receipt.customerEmail}</span>
              </div>
            </div>
          </div>
          
          <div className="mb-6">
            <h3 className="font-semibold mb-3">Items Ordered</h3>
            <div className="space-y-3">
              {receipt.items.map((item) => (
                <div key={item.id} className="flex justify-between items-center py-2 border-b border-gray-100">
                  <div>
                    <p className="font-medium">{item.name}</p>
                    <p className="text-sm text-gray-600">Qty: {item.qty} × {formatCurrency(item.price)}</p>
                  </div>
                  <span className="font-semibold">{formatCurrency(item.lineTotal)}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="border-t pt-4 mb-6">
            <div className="space-y-2">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>{formatCurrency(receipt.subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span>Tax</span>
                <span>{formatCurrency(receipt.tax)}</span>
              </div>
              <div className="flex justify-between font-bold text-lg border-t pt-2">
                <span>Total Paid</span>
                <span>{formatCurrency(receipt.total)}</span>
              </div>
            </div>
          </div>
          
          <div className="bg-blue-50 rounded-lg p-4 mb-6">
            <h3 className="font-semibold text-blue-900 mb-2">Delivery Information</h3>
            <div className="space-y-2 text-sm text-blue-800">
              <p><strong>Estimated Delivery:</strong> {estimatedDelivery}</p>
              <p><strong>Delivery Address:</strong> Will be confirmed via email</p>
              <p><strong>Tracking:</strong> You'll receive tracking details within 24 hours</p>
            </div>
          </div>
          
          <div className="bg-green-50 rounded-lg p-4 mb-6">
            <p className="text-sm text-green-800">
              <strong>What's next?</strong> You will receive an order confirmation email at <strong>{receipt.customerEmail}</strong> shortly. 
              Your items will be processed and shipped within 1-2 business days.
            </p>
          </div>
          
          <button onClick={onClose} className="btn-primary w-full">
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
}