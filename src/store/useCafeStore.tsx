import React, { createContext, useContext, useEffect, useState } from 'react';
import { INITIAL_MENU, CAFE_INFO } from '../data/menuData';
import { CafeSettings, CartItem, MenuItem, Order, OrderStatus } from '../types';

const STORAGE_KEYS = {
  MENU: 'pp_cafe_menu_v1',
  CART: 'pp_cafe_cart_v1',
  ORDERS: 'pp_cafe_orders_v1',
  SETTINGS: 'pp_cafe_settings_v1',
};

const DEFAULT_SETTINGS: CafeSettings = {
  isOpen: true,
  whatsappNumber: CAFE_INFO.whatsappRaw,
  upiId: 'princepavilion@okicici',
  merchantName: 'Prince Pavilion Cafe',
  razorpayKeyId: 'rzp_live_princepavilion',
  totalTables: 10,
};

const SEED_ORDERS: Order[] = [
  {
    id: 'PP-1042',
    createdAt: new Date(Date.now() - 1000 * 60 * 18).toISOString(),
    customerName: 'Rohan Kulkarni',
    customerPhone: '9845123456',
    orderMode: 'dine-in',
    tableNumber: 'Table 4',
    guestCount: 4,
    items: [
      { id: 'pizza-tandoori-paneer', name: 'Tandoori Paneer Pizza', price: 251, quantity: 1, isVeg: true },
      { id: 'starter-peri-peri-fries', name: 'Peri Peri Fries', price: 131, quantity: 2, isVeg: true },
      { id: 'maggi-cheese', name: 'Cheese Maggi', price: 132, quantity: 1, isVeg: true },
    ],
    subtotal: 645,
    taxes: 0,
    total: 645,
    paymentMethod: 'upi',
    paymentStatus: 'paid',
    paymentRef: 'UPI-431982014',
    status: 'preparing',
    whatsappSent: true,
  },
  {
    id: 'PP-1041',
    createdAt: new Date(Date.now() - 1000 * 60 * 42).toISOString(),
    customerName: 'Sneha Patil',
    customerPhone: '9740098765',
    orderMode: 'takeaway',
    pickupTime: 'In 15 mins',
    items: [
      { id: 'burger-chicken-cheese', name: 'Chicken Cheese Burger', price: 185, quantity: 2, isVeg: false },
      { id: 'momos-paneer', name: 'Paneer Momos', price: 159, quantity: 1, isVeg: true },
    ],
    subtotal: 529,
    taxes: 0,
    total: 529,
    paymentMethod: 'counter',
    paymentStatus: 'pay-at-counter',
    status: 'ready',
    whatsappSent: true,
  },
];

interface CafeContextValue {
  menu: MenuItem[];
  cart: CartItem[];
  orders: Order[];
  settings: CafeSettings;
  cartCount: number;
  cartSubtotal: number;
  addToCart: (item: MenuItem) => void;
  removeFromCart: (itemId: string) => void;
  updateCartQty: (itemId: string, qty: number) => void;
  clearCart: () => void;
  placeOrder: (order: Omit<Order, 'id' | 'createdAt' | 'status'>) => Order;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  toggleMenuAvailability: (itemId: string) => void;
  updateMenuPrice: (itemId: string, price: number) => void;
  addMenuItem: (item: Omit<MenuItem, 'id'>) => void;
  updateSettings: (partial: Partial<CafeSettings>) => void;
}

const CafeContext = createContext<CafeContextValue | null>(null);

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function readMenuStorage(): MenuItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.MENU);
    if (!raw) return INITIAL_MENU;
    const saved = JSON.parse(raw) as MenuItem[];
    if (!Array.isArray(saved)) return INITIAL_MENU;
    const savedById = new Map(saved.filter((item) => item && typeof item.id === 'string').map((item) => [item.id, item]));
    const refreshedDefaults = INITIAL_MENU.map((item) => {
      const previous = savedById.get(item.id);
      return previous ? { ...previous, ...item } : item;
    });
    const customItems = saved.filter((item) => item && typeof item.id === 'string' && !INITIAL_MENU.some((base) => base.id === item.id));
    return [...refreshedDefaults, ...customItems];
  } catch {
    return INITIAL_MENU;
  }
}

export const CafeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [menu, setMenu] = useState<MenuItem[]>(readMenuStorage);
  const [cart, setCart] = useState<CartItem[]>(() => readStorage(STORAGE_KEYS.CART, []));
  const [orders, setOrders] = useState<Order[]>(() => readStorage(STORAGE_KEYS.ORDERS, SEED_ORDERS));
  const [settings, setSettings] = useState<CafeSettings>(() =>
    readStorage(STORAGE_KEYS.SETTINGS, DEFAULT_SETTINGS)
  );

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.MENU, JSON.stringify(menu));
  }, [menu]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
  }, [settings]);

  const addToCart = (item: MenuItem) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.item.id === item.id);
      if (existing) {
        return prev.map((c) => (c.item.id === item.id ? { ...c, quantity: c.quantity + 1 } : c));
      }
      return [...prev, { item, quantity: 1 }];
    });
  };

  const removeFromCart = (itemId: string) => {
    setCart((prev) => prev.filter((c) => c.item.id !== itemId));
  };

  const updateCartQty = (itemId: string, qty: number) => {
    if (qty <= 0) {
      removeFromCart(itemId);
      return;
    }
    setCart((prev) => prev.map((c) => (c.item.id === itemId ? { ...c, quantity: qty } : c)));
  };

  const clearCart = () => setCart([]);

  const placeOrder = (orderData: Omit<Order, 'id' | 'createdAt' | 'status'>): Order => {
    const orderNum = 1043 + orders.length;
    const newOrder: Order = {
      ...orderData,
      id: `PP-${orderNum}`,
      createdAt: new Date().toISOString(),
      status: 'pending',
    };
    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
    return newOrder;
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status } : o)));
  };

  const toggleMenuAvailability = (itemId: string) => {
    setMenu((prev) => prev.map((m) => (m.id === itemId ? { ...m, available: !m.available } : m)));
  };

  const updateMenuPrice = (itemId: string, price: number) => {
    setMenu((prev) => prev.map((m) => (m.id === itemId ? { ...m, price } : m)));
  };

  const addMenuItem = (item: Omit<MenuItem, 'id'>) => {
    const id = `${item.category.toLowerCase().replace(/\s+/g, '-')}-${Date.now()}`;
    setMenu((prev) => [{ ...item, id }, ...prev]);
  };

  const updateSettings = (partial: Partial<CafeSettings>) => {
    setSettings((prev) => ({ ...prev, ...partial }));
  };

  const cartCount = cart.reduce((acc, c) => acc + c.quantity, 0);
  const cartSubtotal = cart.reduce((acc, c) => acc + c.item.price * c.quantity, 0);

  return (
    <CafeContext.Provider
      value={{
        menu,
        cart,
        orders,
        settings,
        cartCount,
        cartSubtotal,
        addToCart,
        removeFromCart,
        updateCartQty,
        clearCart,
        placeOrder,
        updateOrderStatus,
        toggleMenuAvailability,
        updateMenuPrice,
        addMenuItem,
        updateSettings,
      }}
    >
      {children}
    </CafeContext.Provider>
  );
};

export const useCafeStore = () => {
  const ctx = useContext(CafeContext);
  if (!ctx) throw new Error('useCafeStore must be used inside CafeProvider');
  return ctx;
};
