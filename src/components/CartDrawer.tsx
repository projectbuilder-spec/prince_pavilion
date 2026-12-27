import React from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight, UtensilsCrossed } from 'lucide-react';
import { useCafeStore } from '../store/useCafeStore';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onProceedToCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  onProceedToCheckout,
}) => {
  const { cart, cartSubtotal, updateCartQty, removeFromCart, clearCart } = useCafeStore();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/75 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="relative z-10 w-full max-w-md bg-[#12100E] border-l border-[#F5EFE6]/12 h-full flex flex-col shadow-[-20px_0_60px_rgba(0,0,0,0.8)]">
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-[#F5EFE6]/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#D9822B]/15 border border-[#D9822B]/30 flex items-center justify-center text-[#D9822B]">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif-display text-xl font-semibold text-[#F5EFE6]">
                Your Order
              </h3>
              <p className="text-xs text-[#B6AA99]">Dine-In &amp; Takeaway Only</p>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Close Cart"
            className="w-9 h-9 rounded-full bg-[#1A1714] border border-[#F5EFE6]/10 text-[#B6AA99] hover:text-[#F5EFE6] flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-4">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-16">
              <div className="w-16 h-16 rounded-full bg-[#1A1714] border border-[#F5EFE6]/10 flex items-center justify-center text-[#D9822B]/60 mb-4">
                <UtensilsCrossed className="w-7 h-7" />
              </div>
              <p className="font-serif-display text-2xl text-[#F5EFE6] mb-2">
                Your plate is empty
              </p>
              <p className="text-sm text-[#B6AA99] max-w-xs mb-6">
                Add freshly baked pizzas, crispy momos, burgers, or steaming Maggi to start your
                Dine-In or Takeaway order.
              </p>
              <a
                href="#menu"
                onClick={onClose}
                className="px-6 py-2.5 rounded-full bg-[#D9822B] text-[#0D0C0B] text-xs font-semibold uppercase tracking-wider"
              >
                Browse Menu
              </a>
            </div>
          ) : (
            <>
              {cart.map(({ item, quantity }) => (
                <div
                  key={item.id}
                  className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-[#181512] border border-[#F5EFE6]/8"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 rounded-xl object-cover shrink-0 border border-[#F5EFE6]/10"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`w-2 h-2 rounded-full shrink-0 ${
                          item.isVeg ? 'bg-emerald-400' : 'bg-rose-400'
                        }`}
                      />
                      <h4 className="text-sm font-semibold text-[#F5EFE6] truncate">{item.name}</h4>
                    </div>
                    <p className="text-xs text-[#D4AF37] font-medium mt-0.5">
                      ₹{item.price} × {quantity} = ₹{item.price * quantity}
                    </p>

                    <div className="flex items-center gap-2 mt-2.5">
                      <div className="inline-flex items-center bg-[#110F0D] border border-[#F5EFE6]/12 rounded-lg">
                        <button
                          onClick={() => updateCartQty(item.id, quantity - 1)}
                          className="w-7 h-7 flex items-center justify-center text-[#EAE0D5] hover:text-[#D9822B] cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2.5 text-xs font-bold text-[#F5EFE6]">{quantity}</span>
                        <button
                          onClick={() => updateCartQty(item.id, quantity + 1)}
                          className="w-7 h-7 flex items-center justify-center text-[#EAE0D5] hover:text-[#D9822B] cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <button
                        onClick={() => removeFromCart(item.id)}
                        aria-label="Remove item"
                        className="ml-auto text-[#B6AA99]/60 hover:text-rose-400 p-1 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              <button
                onClick={clearCart}
                className="text-xs text-[#B6AA99]/70 hover:text-rose-400 underline cursor-pointer"
              >
                Clear all items
              </button>
            </>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="p-5 sm:p-6 bg-[#161310] border-t border-[#F5EFE6]/10 space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#B6AA99]">
                <span>Item Subtotal</span>
                <span>₹{cartSubtotal}</span>
              </div>
              <div className="flex justify-between text-[#B6AA99]">
                <span>Packaging / Table Service</span>
                <span className="text-emerald-400">Included</span>
              </div>
              <div className="flex justify-between text-base font-bold text-[#F5EFE6] pt-2 border-t border-[#F5EFE6]/10">
                <span>Total Payable</span>
                <span className="text-[#D4AF37]">₹{cartSubtotal}</span>
              </div>
            </div>

            <button
              onClick={onProceedToCheckout}
              className="w-full py-3.5 rounded-full bg-gradient-to-r from-[#D9822B] to-[#C87D4B] text-[#0D0C0B] font-semibold text-sm tracking-wide hover:brightness-110 transition-all shadow-[0_10px_28px_rgba(217,130,43,0.3)] flex items-center justify-center gap-2 cursor-pointer"
            >
              Checkout · Dine-In / Takeaway
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
