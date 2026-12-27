import React from 'react';
import { MapPin, Phone, Clock, MessageCircle, ExternalLink, ShieldCheck } from 'lucide-react';
import { CAFE_INFO } from '../data/menuData';
import { useCafeStore } from '../store/useCafeStore';
import { buildWhatsAppChatUrl } from '../utils/whatsapp';

interface ContactFooterProps {
  onOpenAdmin: () => void;
}

export const ContactFooter: React.FC<ContactFooterProps> = ({ onOpenAdmin }) => {
  const { settings } = useCafeStore();

  return (
    <footer id="contact" className="bg-[#0A0908] border-t border-[#F5EFE6]/10 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 pb-14 border-b border-[#F5EFE6]/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-3.5">
              <img
                src="/images/logo.jpg"
                alt="Prince Pavilion Cafe Logo"
                className="w-14 h-14 rounded-full object-cover border border-[#D4AF37]/50"
              />
              <div>
                <h3 className="font-serif-display text-2xl font-semibold text-[#F5EFE6]">
                  {CAFE_INFO.name}
                </h3>
                <p className="text-xs text-[#D9822B] tracking-widest uppercase">
                  {CAFE_INFO.tagline}
                </p>
              </div>
            </div>

            <p className="text-sm text-[#B6AA99] leading-relaxed">
              Casual college-area cafe opposite JNNCE Last Gate, Navule. Freshly prepared pizzas,
              burgers, momos, Maggi, sandwiches &amp; starters for Dine-In &amp; Takeaway.
            </p>

            <a
              href={buildWhatsAppChatUrl(settings.whatsappNumber)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-[#25D366]/15 border border-[#25D366]/40 text-[#4ADE80] hover:bg-[#25D366]/25 transition-all text-sm font-semibold"
            >
              <MessageCircle className="w-4 h-4" />
              Chat on WhatsApp
            </a>
          </div>

          {/* Visit Us */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-xs uppercase tracking-[0.24em] text-[#D9822B] font-semibold">
              Location &amp; Contact
            </h4>

            <div className="flex items-start gap-3 text-sm text-[#EAE0D5]">
              <MapPin className="w-4 h-4 text-[#D9822B] shrink-0 mt-1" />
              <div>
                <p className="leading-relaxed text-[#B6AA99]">{CAFE_INFO.address}</p>
                <a
                  href={CAFE_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-[#D9822B] hover:underline mt-2 font-medium"
                >
                  Open in Google Maps
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            <div className="flex items-center gap-3 text-sm">
              <Phone className="w-4 h-4 text-[#D9822B] shrink-0" />
              <a
                href={`tel:${CAFE_INFO.phone.replace(/\s+/g, '')}`}
                className="text-[#F5EFE6] hover:text-[#D9822B] transition-colors font-medium"
              >
                {CAFE_INFO.phone}
              </a>
            </div>
          </div>

          {/* Opening Hours */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-xs uppercase tracking-[0.24em] text-[#D9822B] font-semibold">
              Opening Hours (Dine-In &amp; Takeaway)
            </h4>
            <div className="space-y-2.5 bg-[#141210] p-5 rounded-2xl border border-[#F5EFE6]/8">
              {CAFE_INFO.hours.map((h) => (
                <div
                  key={h.day}
                  className="flex items-center justify-between text-sm border-b last:border-b-0 border-[#F5EFE6]/6 pb-2 last:pb-0"
                >
                  <span className="text-[#B6AA99] flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-[#D9822B]" />
                    {h.day}
                  </span>
                  <span className="text-[#F5EFE6] font-medium">{h.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#B6AA99]/70">
          <p>
            © {new Date().getFullYear()} {CAFE_INFO.name} · Navule, Shivamogga. Dine-In &amp;
            Takeaway Only.
          </p>
          <button
            onClick={onOpenAdmin}
            className="inline-flex items-center gap-1.5 text-[#B6AA99] hover:text-[#D9822B] transition-colors cursor-pointer"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            Owner Admin Dashboard
          </button>
        </div>
      </div>
    </footer>
  );
};
