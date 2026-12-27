import React, { useEffect, useState } from 'react';
import { Menu, X, ShoppingBag, ShieldCheck } from 'lucide-react';
import { useCafeStore } from '../store/useCafeStore';

interface NavbarProps {
  onOpenCart: () => void;
  onOpenAdmin: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenCart, onOpenAdmin }) => {
  const { cartCount, settings } = useCafeStore();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Our Story', href: '#story' },
    { label: 'Menu', href: '#menu' },
    { label: 'Inside Cafe', href: '#gallery' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
        scrolled
          ? 'bg-[#0D0C0B]/92 backdrop-blur-xl border-b border-[#F5EFE6]/10 py-3 shadow-[0_12px_40px_rgba(0,0,0,0.65)]'
          : 'bg-gradient-to-b from-[#0D0C0B]/85 via-[#0D0C0B]/40 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#home" className="flex items-center gap-3 group">
          <div className="relative w-11 h-11 sm:w-12 sm:h-12 rounded-full overflow-hidden border border-[#D4AF37]/50 shadow-[0_0_20px_rgba(217,130,43,0.2)] group-hover:scale-105 transition-transform duration-300">
            <img
              src="/images/logo.jpg"
              alt="Prince Pavilion Cafe Logo"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="leading-tight">
            <span className="font-serif-display text-lg sm:text-xl font-semibold tracking-wide text-[#F5EFE6] block">
              Prince Pavilion
            </span>
            <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#D9822B] flex items-center gap-1.5">
              <span
                className={`inline-block w-1.5 h-1.5 rounded-full ${
                  settings.isOpen ? 'bg-emerald-400' : 'bg-rose-400'
                }`}
              />
              {settings.isOpen ? 'Dine-In & Takeaway Open' : 'Currently Closed'}
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#EAE0D5]/80 hover:text-[#D9822B] transition-colors relative after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-[1px] after:bg-[#D9822B] hover:after:w-full after:transition-all after:duration-300"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <button
            onClick={onOpenAdmin}
            title="Admin Dashboard"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-medium text-[#B6AA99] hover:text-[#F5EFE6] bg-[#1A1714]/80 border border-[#F5EFE6]/10 hover:border-[#D9822B]/40 transition-all cursor-pointer"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-[#D9822B]" />
            Admin
          </button>

          <button
            onClick={onOpenCart}
            aria-label="Open Cart"
            className="relative p-2.5 rounded-full bg-[#1A1714]/90 border border-[#F5EFE6]/12 text-[#F5EFE6] hover:border-[#D9822B] hover:text-[#D9822B] transition-all cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1 rounded-full bg-[#D9822B] text-[#0D0C0B] text-[11px] font-bold flex items-center justify-center shadow-lg">
                {cartCount}
              </span>
            )}
          </button>

          <a
            href="#menu"
            className="hidden sm:inline-flex items-center px-5 py-2.5 rounded-full bg-gradient-to-r from-[#D9822B] to-[#C87D4B] text-[#0D0C0B] text-sm font-semibold tracking-wide hover:brightness-110 transition-all shadow-[0_6px_24px_rgba(217,130,43,0.3)]"
          >
            Order Now
          </a>

          <button
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle Menu"
            className="lg:hidden p-2.5 rounded-full bg-[#1A1714]/90 border border-[#F5EFE6]/12 text-[#F5EFE6]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#12100E]/98 backdrop-blur-xl border-b border-[#F5EFE6]/10 px-6 py-6 space-y-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block text-base font-medium text-[#F5EFE6] hover:text-[#D9822B] py-1.5 border-b border-[#F5EFE6]/5"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2 flex items-center gap-3">
            <a
              href="#menu"
              onClick={() => setMobileOpen(false)}
              className="flex-1 text-center py-3 rounded-full bg-gradient-to-r from-[#D9822B] to-[#C87D4B] text-[#0D0C0B] font-semibold text-sm"
            >
              Order Now
            </a>
            <button
              onClick={() => {
                setMobileOpen(false);
                onOpenAdmin();
              }}
              className="px-4 py-3 rounded-full bg-[#1A1714] border border-[#F5EFE6]/15 text-sm text-[#EAE0D5] flex items-center gap-1.5"
            >
              <ShieldCheck className="w-4 h-4 text-[#D9822B]" />
              Admin
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
