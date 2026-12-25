'use client';

import Link from 'next/link';
import Image from 'next/image';

export default function CatalogBanner() {

  return (
    <section className="relative bg-black py-10 sm:py-12 lg:py-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          {/* Left Collage: 3-col row on mobile, flush 2+1 bento on desktop */}
          <div className="lg:col-span-4 grid grid-cols-3 lg:grid-cols-2 gap-2.5 sm:gap-3">
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden shadow-lg border border-white/10">
              <Image src="/wall coating_edited.webp" alt="Wall Coating" title="Wall Coating" fill sizes="(max-width: 1024px) 33vw, 20vw" className="object-cover hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden shadow-lg border border-white/10">
              <Image src="/floor polishing.webp" alt="Floor Polishing" title="Floor Polishing" fill sizes="(max-width: 1024px) 33vw, 20vw" className="object-cover hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="relative aspect-[4/3] lg:col-span-2 lg:aspect-[16/9] rounded-xl overflow-hidden shadow-lg border border-white/10">
              <Image src="/CAR PARK 3.webp" alt="Car Park Flooring" title="Car Park Flooring" fill sizes="(max-width: 1024px) 33vw, 35vw" className="object-cover hover:scale-105 transition-transform duration-500" />
            </div>
          </div>

          {/* Center CTA */}
          <div className="lg:col-span-4 text-center py-2 lg:py-6 px-2 sm:px-4">
            <span className="inline-block text-[11px] font-semibold uppercase tracking-widest text-[var(--primary)] mb-2">
              Explore Our Systems
            </span>
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight mb-3">
              Get Inspired With Our Latest Catalog
            </h3>
            <p className="text-sm sm:text-base text-gray-300 mb-6 max-w-md mx-auto">
              Explore new trends to make yours with our selection.
            </p>
            <div className="flex justify-center">
              <Link
                href="/products-services"
                className="inline-block bg-white text-gray-900 px-7 py-3 rounded-full text-sm sm:text-base font-semibold hover:bg-[var(--primary)] hover:text-white transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                View Catalog
              </Link>
            </div>
          </div>

          {/* Right Collage: 3-col row on mobile, flush 1+2 bento on desktop */}
          <div className="lg:col-span-4 grid grid-cols-3 lg:grid-cols-2 gap-2.5 sm:gap-3">
            <div className="relative aspect-[4/3] lg:col-span-2 lg:aspect-[16/9] rounded-xl overflow-hidden shadow-lg border border-white/10">
              <Image src="/staircasePU.webp" alt="Staircase PU" title="Staircase PU" fill sizes="(max-width: 1024px) 33vw, 35vw" className="object-cover hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden shadow-lg border border-white/10">
              <Image src="/98ffb219-930d-4ca9-9a8c-914e59590234_JPG.webp" alt="Chemical Resistant Flooring" title="Chemical Resistant Flooring" fill sizes="(max-width: 1024px) 33vw, 20vw" className="object-cover hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden shadow-lg border border-white/10">
              <Image src="/EPU.webp" alt="EPU Flooring" title="EPU Flooring" fill sizes="(max-width: 1024px) 33vw, 20vw" className="object-cover hover:scale-105 transition-transform duration-500" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
