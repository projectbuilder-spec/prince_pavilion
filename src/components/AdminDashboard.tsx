import React, { useMemo, useState } from 'react';
import {
  X,
  ShieldCheck,
  ClipboardList,
  Utensils,
  Settings,
  CheckCircle2,
  Clock,
  ChefHat,
  Plus,
  MessageCircle,
  IndianRupee,
  Lock,
} from 'lucide-react';
import { useCafeStore } from '../store/useCafeStore';
import { CATEGORIES } from '../data/menuData';
import { MenuCategory, OrderStatus } from '../types';
import { buildWhatsAppOrderUrl } from '../utils/whatsapp';

interface AdminDashboardProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ isOpen, onClose }) => {
  const {
    menu,
    orders,
    settings,
    updateOrderStatus,
    toggleMenuAvailability,
    updateMenuPrice,
    addMenuItem,
    updateSettings,
  } = useCafeStore();

  const [unlocked, setUnlocked] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');
  const [activeTab, setActiveTab] = useState<'orders' | 'menu' | 'settings'>('orders');
  const [orderFilter, setOrderFilter] = useState<'all' | 'dine-in' | 'takeaway'>('all');

  // Add item form state
  const [newName, setNewName] = useState('');
  const [newPrice, setNewPrice] = useState('');
  const [newCategory, setNewCategory] = useState<MenuCategory>('Burger');
  const [newIsVeg, setNewIsVeg] = useState(true);

  const stats = useMemo(() => {
    const totalRevenue = orders
      .filter((o) => o.status !== 'cancelled')
      .reduce((sum, o) => sum + o.total, 0);
    const activeOrders = orders.filter(
      (o) => o.status === 'pending' || o.status === 'preparing' || o.status === 'ready'
    ).length;
    const dineInCount = orders.filter((o) => o.orderMode === 'dine-in').length;
    const takeawayCount = orders.filter((o) => o.orderMode === 'takeaway').length;
    return { totalRevenue, activeOrders, dineInCount, takeawayCount };
  }, [orders]);

  const filteredOrders = useMemo(() => {
    if (orderFilter === 'all') return orders;
    return orders.filter((o) => o.orderMode === orderFilter);
  }, [orders, orderFilter]);

  if (!isOpen) return null;

  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput === settings.adminPin) {
      setUnlocked(true);
      setPinError('');
    } else {
      setPinError('Incorrect PIN. Demo PIN is 2026.');
    }
  };

  const handleAddMenuItem = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedPrice = Number(newPrice);
    if (!newName.trim() || !parsedPrice || parsedPrice <= 0) return;

    const categoryObj = CATEGORIES.find((c) => c.id === newCategory);
    addMenuItem({
      name: newName.trim(),
      category: newCategory,
      price: parsedPrice,
      isVeg: newIsVeg,
      description: `Freshly prepared ${newName.trim()} from Prince Pavilion kitchen.`,
      image: categoryObj?.image || '/images/menu-burger.jpg',
      available: true,
    });
    setNewName('');
    setNewPrice('');
  };

  const statusBadge = (status: OrderStatus) => {
    switch (status) {
      case 'pending':
        return 'bg-amber-500/15 text-amber-300 border-amber-400/30';
      case 'preparing':
        return 'bg-sky-500/15 text-sky-300 border-sky-400/30';
      case 'ready':
        return 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30';
      case 'completed':
        return 'bg-zinc-500/20 text-zinc-300 border-zinc-400/20';
      case 'cancelled':
        return 'bg-rose-500/15 text-rose-300 border-rose-400/30';
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xl flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="w-full max-w-6xl rounded-3xl bg-[#12100E] border border-[#F5EFE6]/15 shadow-[0_30px_90px_rgba(0,0,0,0.9)] overflow-hidden my-auto max-h-[92vh] flex flex-col">
        {/* Top Bar */}
        <div className="px-6 py-4 bg-[#181512] border-b border-[#F5EFE6]/10 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#D9822B]/15 border border-[#D9822B]/30 flex items-center justify-center text-[#D9822B]">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-serif-display text-xl sm:text-2xl font-semibold text-[#F5EFE6]">
                Prince Pavilion Admin
              </h2>
              <p className="text-xs text-[#B6AA99]">
                Live Dine-In &amp; Takeaway Orders · Menu · WhatsApp &amp; Gateway
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Close Admin"
            className="w-9 h-9 rounded-full bg-[#110F0D] border border-[#F5EFE6]/12 text-[#B6AA99] hover:text-[#F5EFE6] flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* PIN Gate */}
        {!unlocked ? (
          <form onSubmit={handlePinSubmit} className="p-8 sm:p-12 max-w-md mx-auto text-center space-y-5">
            <div className="w-14 h-14 rounded-2xl bg-[#1A1714] border border-[#D9822B]/30 flex items-center justify-center text-[#D9822B] mx-auto">
              <Lock className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-serif-display text-2xl text-[#F5EFE6]">Owner Access</h3>
              <p className="text-xs text-[#B6AA99] mt-1">
                Enter your 4-digit Admin PIN to manage orders, menu &amp; payment settings.
                <br />
                <span className="text-[#D9822B]">Demo PIN: {settings.adminPin}</span>
              </p>
            </div>
            <input
              type="password"
              maxLength={8}
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value)}
              placeholder="Enter PIN (2026)"
              className="w-full text-center tracking-[0.4em] px-4 py-3 rounded-xl bg-[#1A1714] border border-[#F5EFE6]/15 text-lg text-[#F5EFE6] focus:outline-none focus:border-[#D9822B]"
            />
            {pinError && <p className="text-xs text-rose-400">{pinError}</p>}
            <button
              type="submit"
              className="w-full py-3 rounded-full bg-gradient-to-r from-[#D9822B] to-[#C87D4B] text-[#0D0C0B] font-semibold text-sm cursor-pointer"
            >
              Unlock Dashboard
            </button>
          </form>
        ) : (
          <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
            {/* Summary Metrics */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              <div className="p-4 rounded-2xl bg-[#181512] border border-[#F5EFE6]/8">
                <p className="text-xs text-[#B6AA99] flex items-center gap-1.5">
                  <IndianRupee className="w-3.5 h-3.5 text-[#D4AF37]" />
                  Total Revenue
                </p>
                <p className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#D4AF37] mt-1">
                  ₹{stats.totalRevenue}
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-[#181512] border border-[#F5EFE6]/8">
                <p className="text-xs text-[#B6AA99] flex items-center gap-1.5">
                  <ChefHat className="w-3.5 h-3.5 text-[#D9822B]" />
                  Active Kitchen Orders
                </p>
                <p className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#F5EFE6] mt-1">
                  {stats.activeOrders}
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-[#181512] border border-[#F5EFE6]/8">
                <p className="text-xs text-[#B6AA99]">Dine-In Orders</p>
                <p className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#F5EFE6] mt-1">
                  {stats.dineInCount}
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-[#181512] border border-[#F5EFE6]/8">
                <p className="text-xs text-[#B6AA99]">Takeaway Orders</p>
                <p className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#F5EFE6] mt-1">
                  {stats.takeawayCount}
                </p>
              </div>
            </div>

            {/* Navigation Tabs */}
            <div className="flex flex-wrap items-center gap-2 border-b border-[#F5EFE6]/10 pb-3">
              <button
                onClick={() => setActiveTab('orders')}
                className={`px-4 py-2 rounded-full text-xs font-semibold flex items-center gap-2 cursor-pointer ${
                  activeTab === 'orders'
                    ? 'bg-[#D9822B] text-[#0D0C0B]'
                    : 'bg-[#1A1714] text-[#B6AA99] hover:text-[#F5EFE6]'
                }`}
              >
                <ClipboardList className="w-4 h-4" />
                Orders ({orders.length})
              </button>
              <button
                onClick={() => setActiveTab('menu')}
                className={`px-4 py-2 rounded-full text-xs font-semibold flex items-center gap-2 cursor-pointer ${
                  activeTab === 'menu'
                    ? 'bg-[#D9822B] text-[#0D0C0B]'
                    : 'bg-[#1A1714] text-[#B6AA99] hover:text-[#F5EFE6]'
                }`}
              >
                <Utensils className="w-4 h-4" />
                Menu ({menu.length})
              </button>
              <button
                onClick={() => setActiveTab('settings')}
                className={`px-4 py-2 rounded-full text-xs font-semibold flex items-center gap-2 cursor-pointer ${
                  activeTab === 'settings'
                    ? 'bg-[#D9822B] text-[#0D0C0B]'
                    : 'bg-[#1A1714] text-[#B6AA99] hover:text-[#F5EFE6]'
                }`}
              >
                <Settings className="w-4 h-4" />
                WhatsApp &amp; Payment Settings
              </button>
            </div>

            {/* TAB 1: ORDERS */}
            {activeTab === 'orders' && (
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  {(['all', 'dine-in', 'takeaway'] as const).map((f) => (
                    <button
                      key={f}
                      onClick={() => setOrderFilter(f)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-medium capitalize border cursor-pointer ${
                        orderFilter === f
                          ? 'bg-[#D9822B]/20 border-[#D9822B] text-[#F5EFE6]'
                          : 'bg-[#1A1714] border-[#F5EFE6]/10 text-[#B6AA99]'
                      }`}
                    >
                      {f === 'all' ? 'All Orders' : f}
                    </button>
                  ))}
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  {filteredOrders.map((order) => (
                    <div
                      key={order.id}
                      className="p-5 rounded-2xl bg-[#181512] border border-[#F5EFE6]/10 space-y-3"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-sm text-[#F5EFE6]">{order.id}</span>
                            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase bg-[#D9822B]/20 text-[#D9822B]">
                              {order.orderMode === 'dine-in'
                                ? `Dine-In · ${order.tableNumber}`
                                : `Takeaway · ${order.pickupTime}`}
                            </span>
                          </div>
                          <p className="text-xs text-[#B6AA99] mt-1">
                            {order.customerName} · {order.customerPhone}
                          </p>
                        </div>

                        <span
                          className={`px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase border ${statusBadge(
                            order.status
                          )}`}
                        >
                          {order.status}
                        </span>
                      </div>

                      <div className="p-3 rounded-xl bg-[#110F0D] space-y-1 text-xs">
                        {order.items.map((it) => (
                          <div key={it.id} className="flex justify-between text-[#EAE0D5]">
                            <span>
                              {it.quantity}× {it.name}
                            </span>
                            <span className="text-[#B6AA99]">₹{it.price * it.quantity}</span>
                          </div>
                        ))}
                        <div className="pt-1.5 mt-1.5 border-t border-[#F5EFE6]/8 flex justify-between font-bold text-[#D4AF37]">
                          <span>
                            Total ({order.paymentStatus === 'paid' ? 'Paid' : 'Pay at Counter'})
                          </span>
                          <span>₹{order.total}</span>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                        <div className="flex items-center gap-1.5">
                          {(['pending', 'preparing', 'ready', 'completed'] as OrderStatus[]).map(
                            (st) => (
                              <button
                                key={st}
                                onClick={() => updateOrderStatus(order.id, st)}
                                className={`px-2.5 py-1 rounded-lg text-[10px] font-semibold capitalize cursor-pointer border ${
                                  order.status === st
                                    ? 'bg-[#D9822B] text-[#0D0C0B] border-[#D9822B]'
                                    : 'bg-[#110F0D] text-[#B6AA99] border-[#F5EFE6]/10 hover:border-[#F5EFE6]/30'
                                }`}
                              >
                                {st}
                              </button>
                            )
                          )}
                        </div>

                        <a
                          href={buildWhatsAppOrderUrl(settings.whatsappNumber, order)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] text-[#4ADE80] hover:underline font-medium"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          WhatsApp
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 2: MENU MANAGEMENT */}
            {activeTab === 'menu' && (
              <div className="space-y-6">
                {/* Add New Item */}
                <form
                  onSubmit={handleAddMenuItem}
                  className="p-4 rounded-2xl bg-[#181512] border border-[#F5EFE6]/10 grid sm:grid-cols-5 gap-3 items-end"
                >
                  <div className="sm:col-span-2">
                    <label className="block text-[11px] text-[#B6AA99] mb-1">New Dish Name</label>
                    <input
                      type="text"
                      required
                      value={newName}
                      onChange={(e) => setNewName(e.target.value)}
                      placeholder="e.g. Peri Peri Paneer Pizza"
                      className="w-full px-3 py-2 rounded-xl bg-[#110F0D] border border-[#F5EFE6]/12 text-xs text-[#F5EFE6]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-[#B6AA99] mb-1">Category</label>
                    <select
                      value={newCategory}
                      onChange={(e) => setNewCategory(e.target.value as MenuCategory)}
                      className="w-full px-3 py-2 rounded-xl bg-[#110F0D] border border-[#F5EFE6]/12 text-xs text-[#F5EFE6]"
                    >
                      {CATEGORIES.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.id}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] text-[#B6AA99] mb-1">Price (₹)</label>
                    <input
                      type="number"
                      required
                      min={1}
                      value={newPrice}
                      onChange={(e) => setNewPrice(e.target.value)}
                      placeholder="199"
                      className="w-full px-3 py-2 rounded-xl bg-[#110F0D] border border-[#F5EFE6]/12 text-xs text-[#F5EFE6]"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setNewIsVeg((v) => !v)}
                      className={`px-3 py-2 rounded-xl text-xs font-semibold border cursor-pointer ${
                        newIsVeg
                          ? 'bg-emerald-500/15 border-emerald-400/40 text-emerald-300'
                          : 'bg-rose-500/15 border-rose-400/40 text-rose-300'
                      }`}
                    >
                      {newIsVeg ? 'Veg' : 'Non-Veg'}
                    </button>
                    <button
                      type="submit"
                      className="flex-1 py-2 px-3 rounded-xl bg-[#D9822B] text-[#0D0C0B] text-xs font-semibold flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Add
                    </button>
                  </div>
                </form>

                {/* Menu Table */}
                <div className="rounded-2xl border border-[#F5EFE6]/10 overflow-hidden">
                  <div className="max-h-96 overflow-y-auto divide-y divide-[#F5EFE6]/6">
                    {menu.map((item) => (
                      <div
                        key={item.id}
                        className="px-4 py-3 bg-[#161310] flex flex-wrap items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-3 min-w-[200px]">
                          <span
                            className={`w-2 h-2 rounded-full ${
                              item.isVeg ? 'bg-emerald-400' : 'bg-rose-400'
                            }`}
                          />
                          <div>
                            <p className="text-sm font-medium text-[#F5EFE6]">{item.name}</p>
                            <p className="text-[11px] text-[#B6AA99]">{item.category}</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <div className="flex items-center gap-1">
                            <span className="text-xs text-[#B6AA99]">₹</span>
                            <input
                              type="number"
                              value={item.price}
                              onChange={(e) =>
                                updateMenuPrice(item.id, Math.max(1, Number(e.target.value)))
                              }
                              className="w-20 px-2.5 py-1 rounded-lg bg-[#110F0D] border border-[#F5EFE6]/12 text-xs text-[#D4AF37] font-semibold"
                            />
                          </div>

                          <button
                            onClick={() => toggleMenuAvailability(item.id)}
                            className={`px-3 py-1.5 rounded-full text-[11px] font-semibold cursor-pointer flex items-center gap-1 ${
                              item.available
                                ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-400/30'
                                : 'bg-rose-500/15 text-rose-300 border border-rose-400/30'
                            }`}
                          >
                            {item.available ? (
                              <>
                                <CheckCircle2 className="w-3 h-3" /> In Stock
                              </>
                            ) : (
                              <>
                                <Clock className="w-3 h-3" /> Sold Out
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: SETTINGS */}
            {activeTab === 'settings' && (
              <div className="grid sm:grid-cols-2 gap-4 bg-[#181512] p-5 rounded-2xl border border-[#F5EFE6]/10">
                <div>
                  <label className="block text-xs text-[#B6AA99] mb-1.5">
                    Cafe Status (Dine-In &amp; Takeaway)
                  </label>
                  <button
                    onClick={() => updateSettings({ isOpen: !settings.isOpen })}
                    className={`w-full py-2.5 px-4 rounded-xl text-xs font-semibold border cursor-pointer ${
                      settings.isOpen
                        ? 'bg-emerald-500/15 border-emerald-400/40 text-emerald-300'
                        : 'bg-rose-500/15 border-rose-400/40 text-rose-300'
                    }`}
                  >
                    {settings.isOpen ? 'Open for Dine-In & Takeaway' : 'Currently Closed'}
                  </button>
                </div>

                <div>
                  <label className="block text-xs text-[#B6AA99] mb-1.5">
                    WhatsApp Order Number (with country code)
                  </label>
                  <input
                    type="text"
                    value={settings.whatsappNumber}
                    onChange={(e) => updateSettings({ whatsappNumber: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#110F0D] border border-[#F5EFE6]/12 text-xs text-[#F5EFE6]"
                  />
                </div>

                <div>
                  <label className="block text-xs text-[#B6AA99] mb-1.5">UPI ID for Payments</label>
                  <input
                    type="text"
                    value={settings.upiId}
                    onChange={(e) => updateSettings({ upiId: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#110F0D] border border-[#F5EFE6]/12 text-xs text-[#F5EFE6]"
                  />
                </div>

                <div>
                  <label className="block text-xs text-[#B6AA99] mb-1.5">
                    Razorpay Key ID
                  </label>
                  <input
                    type="text"
                    value={settings.razorpayKeyId}
                    onChange={(e) => updateSettings({ razorpayKeyId: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#110F0D] border border-[#F5EFE6]/12 text-xs text-[#F5EFE6]"
                  />
                </div>

                <div>
                  <label className="block text-xs text-[#B6AA99] mb-1.5">
                    Dine-In Table Count
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={40}
                    value={settings.totalTables}
                    onChange={(e) => updateSettings({ totalTables: Number(e.target.value) || 10 })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#110F0D] border border-[#F5EFE6]/12 text-xs text-[#F5EFE6]"
                  />
                </div>

                <div>
                  <label className="block text-xs text-[#B6AA99] mb-1.5">Admin PIN</label>
                  <input
                    type="text"
                    value={settings.adminPin}
                    onChange={(e) => updateSettings({ adminPin: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#110F0D] border border-[#F5EFE6]/12 text-xs text-[#F5EFE6]"
                  />
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
