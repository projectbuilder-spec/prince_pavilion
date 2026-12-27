import React, { useState } from 'react';
import { X, Expand, Gamepad2, Camera } from 'lucide-react';
import { CAFE_GALLERY } from '../data/menuData';

export const InsideCafe: React.FC = () => {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  return (
    <section id="gallery" className="relative py-24 sm:py-32 bg-[#0D0C0B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="h-[1px] w-10 bg-[#D9822B]" />
              <span className="text-xs uppercase tracking-[0.28em] text-[#D9822B] font-semibold">
                Inside Our Cafe
              </span>
            </div>
            <h2 className="font-serif-display text-3xl sm:text-5xl font-semibold text-[#F5EFE6]">
              Good Vibes, Games &amp;{' '}
              <span className="italic text-[#D9822B] font-normal">Warm Corners</span>
            </h2>
          </div>

          <div className="flex items-center gap-4 text-xs text-[#B6AA99]">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#141210] border border-[#F5EFE6]/10">
              <Gamepad2 className="w-4 h-4 text-[#D9822B]" />
              Carrom · Chess · Ludo
            </span>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#141210] border border-[#F5EFE6]/10">
              <Camera className="w-4 h-4 text-[#D9822B]" />
              #PrincePavilion Backdrop
            </span>
          </div>
        </div>

        {/* Editorial Bento Grid of Authentic Interior Photos */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5">
          {CAFE_GALLERY.map((photo, idx) => {
            const spanClass =
              idx === 0
                ? 'md:col-span-7 md:row-span-2 min-h-[340px] md:min-h-[460px]'
                : idx === 1
                ? 'md:col-span-5 min-h-[220px]'
                : idx === 2
                ? 'md:col-span-5 min-h-[220px]'
                : 'md:col-span-6 min-h-[260px]';

            return (
              <button
                key={photo.src}
                onClick={() => setSelectedIdx(idx)}
                className={`group relative overflow-hidden rounded-2xl border border-[#F5EFE6]/10 bg-[#141210] text-left cursor-pointer ${spanClass}`}
              >
                <img
                  src={photo.src}
                  alt={photo.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D0C0B]/92 via-[#0D0C0B]/25 to-transparent" />

                <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#0D0C0B]/65 backdrop-blur-md border border-[#F5EFE6]/15 flex items-center justify-center text-[#F5EFE6] opacity-0 group-hover:opacity-100 transition-opacity">
                  <Expand className="w-4 h-4" />
                </div>

                <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6">
                  <p className="font-serif-display text-xl sm:text-2xl font-medium text-[#F5EFE6]">
                    {photo.title}
                  </p>
                  <p className="text-xs sm:text-sm text-[#B6AA99] mt-1">{photo.caption}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedIdx !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center p-4"
          onClick={() => setSelectedIdx(null)}
        >
          <button
            onClick={() => setSelectedIdx(null)}
            aria-label="Close Preview"
            className="absolute top-5 right-5 w-11 h-11 rounded-full bg-[#1A1714] border border-[#F5EFE6]/20 text-[#F5EFE6] flex items-center justify-center hover:border-[#D9822B]"
          >
            <X className="w-5 h-5" />
          </button>

          <div
            className="max-w-4xl w-full rounded-2xl overflow-hidden bg-[#141210] border border-[#F5EFE6]/15"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={CAFE_GALLERY[selectedIdx].src}
              alt={CAFE_GALLERY[selectedIdx].title}
              className="w-full max-h-[75vh] object-contain bg-black"
            />
            <div className="p-5 border-t border-[#F5EFE6]/10">
              <h3 className="font-serif-display text-2xl text-[#F5EFE6]">
                {CAFE_GALLERY[selectedIdx].title}
              </h3>
              <p className="text-sm text-[#B6AA99] mt-1">
                {CAFE_GALLERY[selectedIdx].caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
