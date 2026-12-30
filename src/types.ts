export type MenuCategory =
  | 'Burger'
  | 'Veg Pizza'
  | 'Fried Momos'
  | 'Maggi'
  | 'Chicken Starters'
  | 'Veg Starters'
  | 'Sandwich'
  | 'Milkshakes'
  | 'Ice Cream Scoop'
  | 'Mocktails'
  | 'Soda'
  | 'Hot Beverages'
  | 'Party Hall';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  price: number;
  isVeg: boolean;
  description: string;
  image: string;
  popular?: boolean;
  available: boolean;
}

export type OrderMode = 'dine-in' | 'takeaway';

export type PaymentMethod = 'upi' | 'card' | 'counter';

export type PaymentStatus = 'paid' | 'pay-at-counter';

export type OrderStatus = 'pending' | 'preparing' | 'ready' | 'completed' | 'cancelled';

export interface CartItem {
  item: MenuItem;
  quantity: number;
}

export interface Order {
  id: string;
  createdAt: string;
  customerName: string;
  customerPhone: string;
  orderMode: OrderMode;
  tableNumber?: string;
  guestCount?: number;
  pickupTime?: string;
  notes?: string;
  items: {
    id: string;
    name: string;
    price: number;
    quantity: number;
    isVeg: boolean;
  }[];
  subtotal: number;
  taxes: number;
  total: number;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  paymentRef?: string;
  status: OrderStatus;
  whatsappSent: boolean;
}

export interface CafeSettings {
  isOpen: boolean;
  whatsappNumber: string;
  upiId: string;
  merchantName: string;
  razorpayKeyId: string;
  totalTables: number;
}
