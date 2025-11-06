import React from 'react';
import { render, screen } from '@testing-library/react';
import { CartSummary } from '../components/CartSummary';
import { Cart } from '../types';

const mockCart: Cart = {
  items: [
    {
      id: '1',
      productId: 'p1',
      name: 'Test Product',
      price: 10,
      qty: 2,
      lineTotal: 20,
    },
  ],
  subtotal: 20,
  tax: 2,
  total: 22,
};

describe('CartSummary', () => {
  it('renders cart totals correctly', () => {
    render(<CartSummary cart={mockCart} />);
    
    expect(screen.getByText('Order Summary')).toBeInTheDocument();
    expect(screen.getByText('$20.00')).toBeInTheDocument(); // subtotal
    expect(screen.getByText('$2.00')).toBeInTheDocument();  // tax
    expect(screen.getByText('$22.00')).toBeInTheDocument(); // total
  });

  it('shows checkout button when enabled', () => {
    const mockCheckout = jest.fn();
    render(
      <CartSummary 
        cart={mockCart} 
        showCheckoutButton 
        onCheckout={mockCheckout} 
      />
    );
    
    expect(screen.getByText('Proceed to Checkout')).toBeInTheDocument();
  });

  it('disables checkout button when cart is empty', () => {
    const emptyCart: Cart = {
      items: [],
      subtotal: 0,
      tax: 0,
      total: 0,
    };
    
    render(
      <CartSummary 
        cart={emptyCart} 
        showCheckoutButton 
        onCheckout={() => {}} 
      />
    );
    
    const button = screen.getByText('Proceed to Checkout');
    expect(button).toBeDisabled();
  });
});