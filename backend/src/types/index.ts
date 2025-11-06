export interface CartResponse {
  items: CartItemResponse[];
  subtotal: number;
  tax: number;
  total: number;
}

export interface CartItemResponse {
  id: string;
  productId: string;
  name: string;
  price: number;
  qty: number;
  lineTotal: number;
}

export interface AddToCartRequest {
  productId: string;
  qty: number;
}

export interface CheckoutRequest {
  customer: {
    name: string;
    email: string;
  };
}

export interface ReceiptResponse {
  id: string;
  userId: string;
  items: CartItemResponse[];
  subtotal: number;
  tax: number;
  total: number;
  customerName: string;
  customerEmail: string;
  timestamp: string;
}