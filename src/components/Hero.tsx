import React from 'react';
import { ArrowDownRight, MapPin, Star, UtensilsCrossed, ShoppingBag, Building2 } from 'lucide-react';
import { CAFE_INFO } from '../data/menuData';

interface HeroProps {
  onOrderNow: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOrderNow }) => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Single Authentic Cafe Interior Background Photograph */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/cafe-interior-3.jpg"
          alt="Prince Pavilion Cafe Interior in Navule, Shivamogga"
          className="w-full h-full object-cover object-center scale-[1.03]"
        />
        {/* Cinematic Dark Charcoal Overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0D0C0B]/88 via-[#0D0C0B]/70 to-[#0D0C0B]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0D0C0B]/85 via-[#0D0C0B]/45 to-[#0D0C0B]/80" />
        <div className="absolute inset-0 grain-overlay pointer-events-none" />
      </div>

      {/* Subtle Warm Amber Ambient Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[320px] rounded-full bg-[#D9822B]/12 blur-[130px] pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-16 sm:py-24">
        {/* Badge */}
        <div className="inline-flex flex-wrap items-center justify-center gap-2.5 px-4 py-1.5 rounded-full bg-[#1A1714]/80 border border-[#D4AF37]/30 backdrop-blur-md mb-8 animate-fade-in-up">
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#D4AF37]">
            <Star className="w-3.5 h-3.5 fill-[#D4AF37] text-[#D4AF37]" />
            {CAFE_INFO.rating} Google ({CAFE_INFO.reviewCount} Reviews)
          </span>
          <span className="text-[#F5EFE6]/25">•</span>
          <span className="text-xs text-[#EAE0D5]/90 tracking-wide">
            Navule, Shivamogga · {CAFE_INFO.costForTwo}
          </span>
          <span className="text-[#F5EFE6]/25 hidden sm:inline">•</span>
          <span className="text-xs text-[#D9822B] font-medium hidden sm:inline">
            Dine-In &amp; Takeaway Only
          </span>
        </div>

        {/* First-floor location highlight */}
        <div className="mx-auto mb-6 inline-flex items-center gap-3 rounded-2xl border-2 border-[#D4AF37] bg-gradient-to-r from-[#D4AF37]/25 via-[#1A1714]/95 to-[#D9822B]/20 px-6 py-3 shadow-[0_0_30px_rgba(212,175,55,0.22)] animate-fade-in-up">
          <Building2 className="h-6 w-6 text-[#F4D46A]" />
          <div className="text-left">
            <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#F4D46A]">Find Us Easily</p>
            <p className="text-lg sm:text-xl font-extrabold tracking-wide text-[#FFF4CF]">WE ARE ON THE FIRST FLOOR</p>
          </div>
        </div>

        {/* Brand Eyebrow */}
        <p className="text-xs sm:text-sm uppercase tracking-[0.38em] text-[#D9822B] font-semibold mb-4 animate-fade-in-up">
          {CAFE_INFO.shortName} · Opposite JNNCE Last Gate
        </p>

        {/* Main Display Heading */}
        <h1 className="font-serif-display text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-tight text-[#F5EFE6] leading-[1.08] mb-6 animate-fade-in-up">
          {CAFE_INFO.heroHeadline}
        </h1>

        {/* Subheadline */}
        <p className="max-w-2xl mx-auto text-base sm:text-lg text-[#EAE0D5]/80 font-light leading-relaxed mb-10 animate-fade-in-up">
          {CAFE_INFO.heroSubheadline}
        </p>

        {/* Service Mode Pills */}
        <div className="flex items-center justify-center gap-4 mb-10 text-xs text-[#B6AA99]">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#141210]/80 border border-[#F5EFE6]/10">
            <UtensilsCrossed className="w-3.5 h-3.5 text-[#D9822B]" />
            Table Dine-In
          </span>
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#141210]/80 border border-[#F5EFE6]/10">
            <ShoppingBag className="w-3.5 h-3.5 text-[#D9822B]" />
            Quick Takeaway
          </span>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up">
          <a
            href="#menu"
            className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-gradient-to-r from-[#D9822B] to-[#C87D4B] text-[#0D0C0B] font-semibold text-sm tracking-wide hover:brightness-110 transition-all shadow-[0_10px_32px_rgba(217,130,43,0.35)] flex items-center justify-center gap-2"
          >
            Explore Menu
            <ArrowDownRight className="w-4 h-4" />
          </a>

          <button
            onClick={onOrderNow}
            className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#F5EFE6] text-[#0D0C0B] font-semibold text-sm tracking-wide hover:bg-[#EAE0D5] transition-all cursor-pointer"
          >
            Order Now
          </button>

          <a
            href={CAFE_INFO.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#1A1714]/80 border border-[#F5EFE6]/20 text-[#F5EFE6] font-medium text-sm hover:border-[#D9822B] hover:text-[#D9822B] transition-all backdrop-blur-md flex items-center justify-center gap-2"
          >
            <MapPin className="w-4 h-4 text-[#D9822B]" />
            Get Directions
          </a>
        </div>
      </div>

      {/* Subtle Scroll Indicator */}
      <a
        href="#story"
        aria-label="Scroll to Our Story"
        className="absolute bottom-7 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#B6AA99]/70 hover:text-[#D9822B] transition-colors animate-float-slow"
      >
        <span className="text-[10px] uppercase tracking-[0.28em]">Scroll</span>
        <span className="w-[1px] h-7 bg-gradient-to-b from-[#D9822B] to-transparent" />
      </a>
    </section>
  );
};
