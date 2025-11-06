import React from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import { CartProvider, useCart } from './state/CartContext';
import { Header } from './components/Header';
import { ProductsPage } from './pages/ProductsPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';

function App() {
  return (
    <CartProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Header />
          <main>
            <Routes>
              <Route path="/" element={<ProductsPage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
            </Routes>
          </main>
          <GlobalModal />
        </div>
      </Router>
    </CartProvider>
  );
}

function GlobalModal() {
  const { receipt, clearReceipt } = useCart();
  const navigate = useNavigate();
  
  const handleClose = () => {
    clearReceipt();
    navigate('/');
  };
  
  if (!receipt) return null;
  
  return (
    <div style={{ position: 'fixed', inset: '0', backgroundColor: 'rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9999 }}>
      <div style={{ backgroundColor: 'white', padding: '30px', borderRadius: '12px', maxWidth: '600px', width: '90%', maxHeight: '80vh', overflow: 'auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '20px' }}>
          <div style={{ width: '60px', height: '60px', backgroundColor: '#10b981', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 15px' }}>
            <span style={{ color: 'white', fontSize: '24px' }}>✓</span>
          </div>
          <h2 style={{ color: '#10b981', fontSize: '24px', margin: '0 0 10px' }}>Order Confirmed!</h2>
          <p style={{ color: '#666', margin: '0' }}>Thank you for your purchase</p>
        </div>
        
        <div style={{ backgroundColor: '#f9fafb', padding: '20px', borderRadius: '8px', marginBottom: '20px' }}>
          <h3 style={{ margin: '0 0 15px', fontSize: '16px' }}>Order Details</h3>
          <div style={{ fontSize: '14px', lineHeight: '1.5' }}>
            <p><strong>Order ID:</strong> {receipt.id.slice(0, 8).toUpperCase()}</p>
            <p><strong>Customer:</strong> {receipt.customerName}</p>
            <p><strong>Email:</strong> {receipt.customerEmail}</p>
            <p><strong>Date:</strong> {new Date(receipt.timestamp).toLocaleDateString('en-IN')}</p>
          </div>
        </div>
        
        <div style={{ marginBottom: '20px' }}>
          <h3 style={{ margin: '0 0 15px', fontSize: '16px' }}>Items Ordered</h3>
          {receipt.items.map((item, index) => (
            <div key={index} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #e5e7eb' }}>
              <span>{item.name} × {item.qty}</span>
              <span>₹{item.lineTotal}</span>
            </div>
          ))}
        </div>
        
        <div style={{ borderTop: '2px solid #e5e7eb', paddingTop: '15px', marginBottom: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
            <span>Subtotal:</span>
            <span>₹{receipt.subtotal}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
            <span>Tax:</span>
            <span>₹{receipt.tax}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '18px', fontWeight: 'bold' }}>
            <span>Total:</span>
            <span>₹{receipt.total}</span>
          </div>
        </div>
        
        <div style={{ backgroundColor: '#dbeafe', padding: '15px', borderRadius: '8px', marginBottom: '20px' }}>
          <p style={{ margin: '0', fontSize: '14px', color: '#1e40af' }}>
            <strong>Estimated Delivery:</strong> {new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>
        
        <button 
          onClick={handleClose}
          style={{ width: '100%', padding: '12px', backgroundColor: '#3b82f6', color: 'white', border: 'none', borderRadius: '6px', fontSize: '16px', cursor: 'pointer' }}
        >
          Continue Shopping
        </button>
      </div>
    </div>
  );
}

export default App;