import React from 'react';
import { Coffee, Users, Sparkles, MapPin } from 'lucide-react';
import { CAFE_INFO } from '../data/menuData';

export const OurStory: React.FC = () => {
  const highlights = [
    {
      icon: Coffee,
      title: 'A Relaxed Cafe Experience',
      desc: 'Warm lighting, board games, and comfortable seating designed to slow down between lectures or unwind after class.',
    },
    {
      icon: Sparkles,
      title: 'Pizza & Fast-Food Favourites',
      desc: 'Hand-crafted veg pizzas, double-cheese burgers, crispy fried momos, steaming Maggi bowls, and grilled sandwiches.',
    },
    {
      icon: Users,
      title: 'Built for Friends & Groups',
      desc: 'Pocket-friendly pricing around ₹300 for two, generous sharing platters, and an inviting lounge for small groups.',
    },
    {
      icon: MapPin,
      title: 'Steps from JNNCE',
      desc: 'Conveniently located on Savalanga Road, right opposite JNNCE Last Gate in Navule, Shivamogga.',
    },
  ];

  return (
    <section id="story" className="relative py-24 sm:py-32 bg-[#0D0C0B] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Editorial Copy */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-3">
              <span className="h-[1px] w-10 bg-[#D9822B]" />
              <span className="text-xs uppercase tracking-[0.28em] text-[#D9822B] font-semibold">
                Our Story
              </span>
            </div>

            <h2 className="font-serif-display text-3xl sm:text-5xl font-semibold text-[#F5EFE6] leading-[1.14]">
              A Place Made for{' '}
              <span className="italic text-[#D9822B] font-normal">Good Times</span>
            </h2>

            <p className="text-[#B6AA99] text-base sm:text-lg leading-relaxed">
              Tucked right opposite the JNNCE Last Gate on Savalanga Road,{' '}
              <span className="text-[#F5EFE6] font-medium">{CAFE_INFO.name}</span> is
              Navule’s neighbourhood hangout for students, friends, and small groups looking for
              great food without the rush.
            </p>

            <p className="text-[#B6AA99] text-base leading-relaxed">
              Whether you’re grabbing a quick takeaway between classes or settling in for a
              dine-in session over Tandoori Paneer Pizza, Peri Peri Fries, and a round of
              carrom, every plate is freshly prepared to order.
            </p>

            {/* Stat Strip */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-[#F5EFE6]/10">
              <div>
                <p className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#D4AF37]">
                  5.0 ★
                </p>
                <p className="text-xs text-[#B6AA99] mt-1">30 Google Reviews</p>
              </div>
              <div>
                <p className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#F5EFE6]">
                  36
                </p>
                <p className="text-xs text-[#B6AA99] mt-1">Fresh Menu Items</p>
              </div>
              <div>
                <p className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#D9822B]">
                  ₹300
                </p>
                <p className="text-xs text-[#B6AA99] mt-1">Approx. for Two</p>
              </div>
            </div>
          </div>

          {/* 4 Editorial Cards */}
          <div className="lg:col-span-6 grid sm:grid-cols-2 gap-4 sm:gap-5">
            {highlights.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="group p-6 rounded-2xl bg-[#141210] border border-[#F5EFE6]/8 hover:border-[#D9822B]/40 transition-all duration-300 shadow-[0_12px_32px_rgba(0,0,0,0.4)]"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#D9822B]/12 border border-[#D9822B]/25 flex items-center justify-center mb-5 group-hover:scale-105 transition-transform">
                    <Icon className="w-5 h-5 text-[#D9822B]" />
                  </div>
                  <h3 className="font-serif-display text-xl font-medium text-[#F5EFE6] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#B6AA99] leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
