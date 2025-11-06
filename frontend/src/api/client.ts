import { Product, Cart, Receipt, Customer } from '../types';

const API_BASE = 'http://localhost:4000/api';
const USER_ID = 'mock-user';

class ApiClient {
  private async request<T>(endpoint: string, options?: RequestInit): Promise<T> {
    const response = await fetch(`${API_BASE}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
      ...options,
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ error: 'Network error' }));
      throw new Error(error.error || 'Request failed');
    }

    return response.json();
  }

  async getProducts(): Promise<Product[]> {
    return this.request<Product[]>('/products');
  }

  async getCart(): Promise<Cart> {
    return this.request<Cart>(`/cart?userId=${USER_ID}`);
  }

  async addToCart(productId: string, qty: number): Promise<Cart> {
    return this.request<Cart>(`/cart?userId=${USER_ID}`, {
      method: 'POST',
      body: JSON.stringify({ productId, qty }),
    });
  }

  async removeFromCart(itemId: string): Promise<Cart> {
    return this.request<Cart>(`/cart/${itemId}?userId=${USER_ID}`, {
      method: 'DELETE',
    });
  }

  async checkout(customer: Customer): Promise<{ receipt: Receipt }> {
    return this.request<{ receipt: Receipt }>(`/checkout?userId=${USER_ID}`, {
      method: 'POST',
      body: JSON.stringify({ customer }),
    });
  }

  async healthCheck(): Promise<{ status: string; database: string }> {
    return this.request<{ status: string; database: string }>('/health');
  }
}

export const apiClient = new ApiClient();