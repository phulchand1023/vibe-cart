import React from 'react';
import { useCart } from '../state/CartContext';
import { ProductCard } from '../components/ProductCard';
import { Loader } from '../components/Loader';
import { ErrorBanner } from '../components/ErrorBanner';

export function ProductsPage() {
  const { products, loading, error } = useCart();

  if (loading && products.length === 0) {
    return <Loader />;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Our Products</h1>
        <p className="text-gray-600 mt-2">Discover our amazing collection of items</p>
      </div>

      {error && (
        <ErrorBanner message={error} />
      )}

      {products.length === 0 && !loading ? (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No products available</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}