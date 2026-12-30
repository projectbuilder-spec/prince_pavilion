import React from 'react';
import { Building2, CalendarDays, MessageCircle, Sparkles } from 'lucide-react';
import { buildWhatsAppChatUrl } from '../utils/whatsapp';
import { CAFE_INFO } from '../data/menuData';

export const PartyHallSection: React.FC = () => {
  const message = encodeURIComponent('Hello Prince Pavilion! I would like to enquire about booking the party hall. Please share availability and package details.');
  const bookingUrl = buildWhatsAppChatUrl(CAFE_INFO.whatsappRaw) + (buildWhatsAppChatUrl(CAFE_INFO.whatsappRaw).includes('?') ? '&' : '?') + 'text=' + message;

  return (
    <section id="party-hall" className="relative overflow-hidden bg-[#14110E] py-24 sm:py-28">
      <div className="absolute inset-0 opacity-20">
        <img src="/images/cafe-stage.jpg" alt="" className="h-full w-full object-cover" loading="lazy" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-[#0D0C0B]/95 via-[#0D0C0B]/85 to-[#0D0C0B]/65" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <p className="mb-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.3em] text-[#D4AF37]"><Sparkles className="h-4 w-4" /> Celebrate at Prince Pavilion</p>
          <h2 className="font-serif-display text-4xl font-semibold leading-tight text-[#F5EFE6] sm:text-5xl">Your Moments.<br/><span className="italic text-[#D9822B]">Our Party Hall.</span></h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#B6AA99]">Make birthdays, get-togethers and special occasions memorable at Prince Pavilion. Contact us to check available dates and package details.</p>
          <a href={bookingUrl} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#D9822B] to-[#D4AF37] px-7 py-3.5 text-sm font-bold text-[#0D0C0B] transition hover:brightness-110"><MessageCircle className="h-5 w-5"/> Enquire on WhatsApp</a>
        </div>
        <div className="rounded-3xl border border-[#D4AF37]/30 bg-[#0D0C0B]/85 p-7 shadow-2xl backdrop-blur-sm sm:p-9">
          <div className="mb-6 flex items-center gap-3"><Building2 className="h-6 w-6 text-[#D4AF37]"/><h3 className="font-serif-display text-2xl font-semibold text-[#F5EFE6]">Party Hall Packages</h3></div>
          <div className="space-y-4">
            <div className="flex items-center justify-between rounded-2xl border border-[#F5EFE6]/10 bg-[#1A1714] p-5"><div><p className="font-semibold text-[#F5EFE6]">Silver</p><p className="mt-1 text-xs text-[#B6AA99]">Party hall package</p></div><p className="text-2xl font-bold text-[#D4AF37]">₹700</p></div>
            <div className="flex items-center justify-between rounded-2xl border border-[#F5EFE6]/10 bg-[#1A1714] p-5"><div><p className="font-semibold text-[#F5EFE6]">Golden</p><p className="mt-1 text-xs text-[#B6AA99]">Party hall package</p></div><p className="text-2xl font-bold text-[#D4AF37]">₹1,600</p></div>
            <div className="flex items-center justify-between rounded-2xl border border-[#F5EFE6]/10 bg-[#1A1714] p-5"><div><p className="font-semibold text-[#F5EFE6]">Platinum</p><p className="mt-1 text-xs text-[#B6AA99]">Price on request</p></div><p className="text-lg font-bold text-[#D4AF37]">Enquire</p></div>
          </div>
          <p className="mt-6 flex items-center gap-2 text-xs text-[#B6AA99]"><CalendarDays className="h-4 w-4 text-[#D9822B]"/> Booking is subject to date and availability confirmation.</p>
        </div>
      </div>
    </section>
  );
};
