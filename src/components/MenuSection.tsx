import React, { useMemo, useState } from 'react';
import { Search, Plus, Minus, Sparkles, Leaf, Flame } from 'lucide-react';
import { CATEGORIES, INITIAL_MENU } from '../data/menuData';
import { useCafeStore } from '../store/useCafeStore';
import { MenuCategory } from '../types';

export const MenuSection: React.FC = () => {
  const { menu, cart, addToCart, updateCartQty } = useCafeStore();
  const [activeCategory, setActiveCategory] = useState<'All' | MenuCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [vegOnly, setVegOnly] = useState(false);

  // Keep newly added default categories visible even when a browser has an older saved menu.
  const visibleMenu = useMemo(() => {
    const savedById = new Map(menu.map((item) => [item.id, item]));
    const defaults = INITIAL_MENU.map((item) => ({ ...item, ...savedById.get(item.id) }));
    const customItems = menu.filter((item) => !INITIAL_MENU.some((base) => base.id === item.id));
    return [...defaults, ...customItems];
  }, [menu]);

  const filteredItems = useMemo(() => {
    return visibleMenu.filter((item) => {
      if (activeCategory !== 'All' && item.category !== activeCategory) return false;
      if (vegOnly && !item.isVeg) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          item.name.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [visibleMenu, activeCategory, vegOnly, searchQuery]);

  const getItemQty = (id: string) => cart.find((c) => c.item.id === id)?.quantity || 0;

  return (
    <section id="menu" className="relative py-24 sm:py-32 bg-[#110F0D] border-y border-[#F5EFE6]/8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="h-[1px] w-10 bg-[#D9822B]" />
              <span className="text-xs uppercase tracking-[0.28em] text-[#D9822B] font-semibold">
                Curated Menu · Dine-In &amp; Takeaway
              </span>
            </div>
            <h2 className="font-serif-display text-3xl sm:text-5xl font-semibold text-[#F5EFE6]">
              Crafted Fresh, Served{' '}
              <span className="italic text-[#D9822B] font-normal">Hot</span>
            </h2>
            <p className="text-[#B6AA99] text-sm sm:text-base mt-3">
              Explore all 36 signature items across 7 sectors — from stone-baked veg pizzas and
              gourmet burgers to crispy fried momos and steaming Maggi bowls.
            </p>
          </div>

          {/* Search & Veg Filter */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative">
              <Search className="w-4 h-4 text-[#B6AA99] absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search pizza, momos, maggi..."
                className="w-full sm:w-64 pl-10 pr-4 py-2.5 rounded-full bg-[#1A1714] border border-[#F5EFE6]/12 text-sm text-[#F5EFE6] placeholder:text-[#B6AA99]/60 focus:outline-none focus:border-[#D9822B] transition-colors"
              />
            </div>

            <button
              onClick={() => setVegOnly((v) => !v)}
              className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                vegOnly
                  ? 'bg-emerald-500/15 border-emerald-400/60 text-emerald-300'
                  : 'bg-[#1A1714] border-[#F5EFE6]/12 text-[#B6AA99] hover:border-[#F5EFE6]/30'
              }`}
            >
              <Leaf className="w-3.5 h-3.5" />
              Pure Veg Only
            </button>
          </div>
        </div>

        {/* Visual Sector Strip (Category Cards with Dish Photos) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 mb-10">
          <button
            onClick={() => setActiveCategory('All')}
            className={`group relative overflow-hidden rounded-2xl p-3 text-left border transition-all cursor-pointer flex flex-col justify-between min-h-[104px] ${
              activeCategory === 'All'
                ? 'bg-gradient-to-br from-[#D9822B]/25 to-[#1A1714] border-[#D9822B]'
                : 'bg-[#1A1714] border-[#F5EFE6]/8 hover:border-[#D9822B]/40'
            }`}
          >
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#D9822B]/20 text-[#D9822B]">
              <Sparkles className="w-4 h-4" />
            </span>
            <div>
              <p className="text-sm font-semibold text-[#F5EFE6]">All Items</p>
              <p className="text-[11px] text-[#B6AA99]">{visibleMenu.length} dishes</p>
            </div>
          </button>

          {CATEGORIES.map((cat) => {
            const count = visibleMenu.filter((m) => m.category === cat.id).length;
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`group relative overflow-hidden rounded-2xl text-left border transition-all cursor-pointer min-h-[104px] flex flex-col justify-end p-3 ${
                  isSelected
                    ? 'border-[#D9822B] ring-1 ring-[#D9822B]/60'
                    : 'border-[#F5EFE6]/10 hover:border-[#D9822B]/50'
                }`}
              >
                <img
                  src={cat.image}
                  alt={cat.label}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div
                  className={`absolute inset-0 transition-opacity ${
                    isSelected
                      ? 'bg-gradient-to-t from-[#0D0C0B] via-[#0D0C0B]/70 to-[#D9822B]/20'
                      : 'bg-gradient-to-t from-[#0D0C0B] via-[#0D0C0B]/75 to-[#0D0C0B]/30'
                  }`}
                />
                <div className="relative z-10">
                  <p className="text-sm font-semibold text-[#F5EFE6] leading-tight">{cat.label}</p>
                  <p className="text-[11px] text-[#D9822B] font-medium mt-0.5">{count} items</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Menu Grid */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-16 rounded-3xl bg-[#141210] border border-[#F5EFE6]/8">
            <p className="font-serif-display text-2xl text-[#F5EFE6] mb-2">No dishes found</p>
            <p className="text-sm text-[#B6AA99]">
              Try clearing your search or switching categories.
            </p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {filteredItems.map((item) => {
              const qty = getItemQty(item.id);
              return (
                <div
                  key={item.id}
                  className={`group rounded-2xl bg-[#161310] border overflow-hidden transition-all duration-300 flex flex-col ${
                    item.available
                      ? 'border-[#F5EFE6]/8 hover:border-[#D9822B]/45 hover:-translate-y-0.5 shadow-[0_14px_34px_rgba(0,0,0,0.45)]'
                      : 'border-[#F5EFE6]/5 opacity-60'
                  }`}
                >
                  {/* Dish Photography Header */}
                  <div className="relative h-44 overflow-hidden bg-[#0D0C0B]">
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#161310] via-transparent to-[#0D0C0B]/40" />

                    {/* Top Badges */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider backdrop-blur-md border ${
                          item.isVeg
                            ? 'bg-[#0D0C0B]/75 border-emerald-400/40 text-emerald-300'
                            : 'bg-[#0D0C0B]/75 border-rose-400/40 text-rose-300'
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            item.isVeg ? 'bg-emerald-400' : 'bg-rose-400'
                          }`}
                        />
                        {item.isVeg ? 'Veg' : 'Non-Veg'}
                      </span>

                      {item.popular && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-[#D9822B] text-[#0D0C0B] shadow-md">
                          <Flame className="w-3 h-3" />
                          Bestseller
                        </span>
                      )}
                    </div>

                    {/* Category Tag */}
                    <span className="absolute bottom-2.5 left-3 text-[11px] uppercase tracking-[0.2em] text-[#D9822B] font-medium">
                      {item.category}
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="font-serif-display text-xl font-semibold text-[#F5EFE6] leading-snug">
                          {item.name}
                        </h3>
                        <span className="font-semibold text-lg text-[#D4AF37] shrink-0">
                          ₹{item.price}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#B6AA99] mt-2 leading-relaxed line-clamp-2">
                        {item.description}
                      </p>
                    </div>

                    {/* Add / Quantity Controls */}
                    <div className="pt-2 border-t border-[#F5EFE6]/6 flex items-center justify-between">
                      {!item.available ? (
                        <span className="text-xs font-medium text-rose-400 uppercase tracking-wider">
                          Currently Sold Out
                        </span>
                      ) : qty === 0 ? (
                        <button
                          onClick={() => addToCart(item)}
                          className="w-full py-2.5 rounded-xl bg-[#221D18] hover:bg-gradient-to-r hover:from-[#D9822B] hover:to-[#C87D4B] text-[#F5EFE6] hover:text-[#0D0C0B] border border-[#D9822B]/30 text-xs font-semibold uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <Plus className="w-4 h-4" />
                          Add to Order
                        </button>
                      ) : (
                        <div className="w-full flex items-center justify-between bg-[#221D18] border border-[#D9822B]/50 rounded-xl p-1">
                          <button
                            onClick={() => updateCartQty(item.id, qty - 1)}
                            aria-label="Decrease quantity"
                            className="w-9 h-8 rounded-lg bg-[#141210] text-[#F5EFE6] hover:text-[#D9822B] flex items-center justify-center cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="text-sm font-bold text-[#F5EFE6]">
                            {qty} in Cart
                          </span>
                          <button
                            onClick={() => updateCartQty(item.id, qty + 1)}
                            aria-label="Increase quantity"
                            className="w-9 h-8 rounded-lg bg-[#D9822B] text-[#0D0C0B] hover:brightness-110 flex items-center justify-center cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
