export type CategoryId = 'technology' | 'fashion' | 'lifestyle' | 'accessories';

export interface CategoryInfo {
  id: CategoryId;
  name: string;
  tagline: string;
  description: string;
  image: string;
  itemCountLabel: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  name: string;
  subtitle: string;
  category: CategoryId;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  image: string;
  gallery?: string[];
  featured: boolean;
  isNewArrival: boolean;
  inStock: boolean;
  variants: string[];
  defaultVariant: string;
  description: string;
  highlights: string[];
  specs: ProductSpec[];
  deliveryEstimate: string;
}

export interface CartItem {
  productId: string;
  variant: string;
  quantity: number;
  addedAt: string;
}

export interface AuthUser {
  id: string;
  fullName: string;
  email: string;
  phone?: string;
  createdAt: string;
  authMode: 'local-demo';
}

export interface AuthCredentials {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface SignupPayload {
  fullName: string;
  email: string;
  phone: string;
  password: string;
}

export interface OrderCustomerInfo {
  fullName: string;
  email: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  pinCode: string;
  deliveryMethod: 'standard' | 'express';
}

export interface DemoOrderSummary {
  orderNumber: string;
  createdAt: string;
  isDemo: true;
  customer: OrderCustomerInfo;
  items: Array<{
    productId: string;
    name: string;
    variant: string;
    unitPrice: number;
    quantity: number;
    image: string;
  }>;
  subtotal: number;
  shippingFee: number;
  total: number;
}

export type ToastVariant = 'success' | 'info' | 'error';

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  variant: ToastVariant;
}
