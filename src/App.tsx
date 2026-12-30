import React, { useState } from 'react';
import { MessageCircle, ShoppingBag } from 'lucide-react';
import { CafeProvider, useCafeStore } from './store/useCafeStore';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { OurStory } from './components/OurStory';
import { MenuSection } from './components/MenuSection';
import { InsideCafe } from './components/InsideCafe';
import { PartyHallSection } from './components/PartyHallSection';
import { ContactFooter } from './components/ContactFooter';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { AdminDashboard } from './components/AdminDashboard';
import { buildWhatsAppChatUrl } from './utils/whatsapp';

const CafeAppContent: React.FC = () => {
  const { cartCount, cartSubtotal, settings } = useCafeStore();
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const tableParam = Number(new URLSearchParams(window.location.search).get('table'));
  const qrTableNumber = Number.isInteger(tableParam) && tableParam >= 1 && tableParam <= 10 ? `Table ${tableParam}` : undefined;

  const handleOpenCheckoutFromCart = () => {
    setCartOpen(false);
    setCheckoutOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#0D0C0B] text-[#F5EFE6] relative">
      <Navbar
        onOpenCart={() => setCartOpen(true)}
        onOpenAdmin={() => setAdminOpen(true)}
      />

      <main>
        <Hero onOrderNow={() => setCartOpen(true)} />
        <OurStory />
        <MenuSection />
        <InsideCafe />
        <PartyHallSection />
      </main>

      <ContactFooter onOpenAdmin={() => setAdminOpen(true)} />

      {/* Floating WhatsApp Concierge Button */}
      <a
        href={buildWhatsAppChatUrl(settings.whatsappNumber)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-30 w-13 h-13 rounded-full bg-[#25D366] text-[#0A1F12] shadow-[0_10px_30px_rgba(37,211,102,0.4)] flex items-center justify-center hover:scale-110 transition-transform"
      >
        <MessageCircle className="w-6 h-6" />
      </a>

      {/* Floating Sticky Cart Bar when items are in cart */}
      {cartCount > 0 && !cartOpen && !checkoutOpen && (
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-30 w-[calc(100%-6rem)] max-w-md">
          <button
            onClick={() => setCartOpen(true)}
            className="w-full px-5 py-3.5 rounded-full bg-gradient-to-r from-[#D9822B] to-[#C87D4B] text-[#0D0C0B] font-semibold text-sm shadow-[0_14px_40px_rgba(0,0,0,0.75)] flex items-center justify-between cursor-pointer hover:brightness-105 transition-all"
          >
            <span className="flex items-center gap-2">
              <ShoppingBag className="w-4 h-4" />
              {cartCount} {cartCount === 1 ? 'Item' : 'Items'} · ₹{cartSubtotal}
            </span>
            <span className="text-xs uppercase tracking-wider font-bold">View Order →</span>
          </button>
        </div>
      )}

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        onProceedToCheckout={handleOpenCheckoutFromCart}
      />

      <CheckoutModal
        isOpen={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        qrTableNumber={qrTableNumber}
      />

      <AdminDashboard
        isOpen={adminOpen}
        onClose={() => setAdminOpen(false)}
      />
    </div>
  );
};

export function App() {
  return (
    <CafeProvider>
      <CafeAppContent />
    </CafeProvider>
  );
}

export default App;
