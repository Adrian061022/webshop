export interface Product {
  id: number;
  name: string;
  description: string | null;
  price: number;
  stock: number;
  category_id: number | null;
  image_url: string | null;
  category?: Category;
  created_at?: string;
  updated_at?: string;
}

export interface Category {
  id: number;
  name: string;
  products_count?: number;
  created_at?: string;
  updated_at?: string;
}

export interface Customer {
  id: number;
  name: string;
  email: string;
  city: string | null;
  created_at?: string;
  updated_at?: string;
}

export interface Order {
  id: number;
  customer_id: number | null;
  total_amount: number;
  status: 'pending' | 'processing' | 'completed' | 'cancelled';
  customer?: Customer;
  order_items?: OrderItem[];
  payment?: Payment;
  shipping?: Shipping;
  created_at?: string;
  updated_at?: string;
}

export interface OrderItem {
  id: number;
  order_id: number;
  product_id: number | null;
  quantity: number;
  price: number;
  product?: Product;
  created_at?: string;
  updated_at?: string;
}

export interface Payment {
  id: number;
  order_id: number;
  amount: number;
  payment_method: 'card' | 'cash' | 'transfer';
  status: 'pending' | 'completed' | 'failed';
  paid_at: string | null;
  is_paid: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface Shipping {
  id: number;
  order_id: number;
  address: string;
  city: string;
  postal_code: string | null;
  status: 'pending' | 'shipped' | 'delivered' | 'cancelled';
  shipped_at: string | null;
  delivered_at: string | null;
  created_at?: string;
  updated_at?: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
  email_verified_at?: string | null;
  created_at?: string;
  updated_at?: string;
}

export interface LoginResponse {
  access_token: string;
  token_type: string;
  user: User;
}

export interface DashboardStats {
  total_customers: number;
  total_orders: number;
  total_revenue: string;
  pending_orders: number;
  latest_orders: LatestOrder[];
}

export interface LatestOrder {
  order_id: number;
  customer_name: string;
  order_date: string;
  total_amount: string;
  payment_status: string;
  is_paid: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CheckoutData {
  customer: {
    name: string;
    email: string;
    city: string;
  };
  items: {
    product_id: number;
    quantity: number;
    price: number;
  }[];
}
