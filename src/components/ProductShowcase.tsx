'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const solutions = [
  {
    name: 'EPU Flooring',
    subtitle: 'High-build chemical & UV-resistant hybrid system',
    tag: 'Industrial',
    slug: 'epu-flooring-system',
    img: '/EPU.webp',
  },
  {
    name: 'Parking Flooring',
    subtitle: 'Anti-skid waterproof deck & ramp coatings',
    tag: 'Commercial',
    slug: 'pu-car-park-coating',
    img: '/CAR PARK 3.webp',
  },
  {
    name: 'Wall Coating',
    subtitle: 'Hygienic seamless protective wall finishes',
    tag: 'Cleanroom',
    slug: 'industrial-commercial-wall-coating',
    img: '/wall coating_edited.webp',
  },
  {
    name: 'Concrete Flooring',
    subtitle: 'Heavy-duty thermal & impact-resistant PU screed',
    tag: 'Heavy Duty',
    slug: 'pu-concrete-flooring',
    img: '/pcf2.webp',
  },
  {
    name: 'Epoxy Flooring',
    subtitle: 'Mirror-gloss self-leveling seamless floors',
    tag: 'Seamless',
    slug: 'self-leveling-epoxy-flooring-system',
    img: '/sunteck.webp',
  },
  {
    name: 'Floor Polishing',
    subtitle: 'Densified high-sheen architectural concrete',
    tag: 'Architectural',
    slug: 'densification-polished-concrete',
    img: '/floor polishing.webp',
  },
  {
    name: 'PU Roller Coating',
    subtitle: 'Dust-proof non-slip staircase & corridor finish',
    tag: 'Protective',
    slug: 'pu-dust-proof-staircase-coating',
    img: '/staircasePU.webp',
  },
];

// Duplicate set for seamless infinite continuous marquee
const marqueeItems = [...solutions, ...solutions];

export default function ProductShowcase() {
  return (
    <section className="py-20 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Professional Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 gap-4">
          <div className="text-center md:text-left">
            <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[var(--primary)] mb-2">
              <span className="w-6 h-[2px] bg-[var(--primary)] inline-block"></span>
              Specialized Systems
            </span>
            <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900">
              Our Flooring <span className="text-[var(--primary)]">Solutions</span>
            </h3>
            <p className="text-sm sm:text-base text-gray-600 mt-2 max-w-xl">
              Engineered resin, polyurethane, and concrete surface systems built for industrial durability and modern aesthetics.
            </p>
          </div>

          <div className="flex justify-center md:justify-end">
            <Link
              href="/products-services"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-gray-200 bg-gray-50 hover:bg-[var(--primary)] text-gray-900 hover:text-white hover:border-[var(--primary)] text-sm font-semibold transition-all duration-300 shadow-sm"
            >
              <span>View All Solutions</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Full-Width Continuous Motion Marquee with Soft Edge Fades */}
      <div className="relative w-full overflow-hidden py-2">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-20 bg-gradient-to-r from-white to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-20 bg-gradient-to-l from-white to-transparent z-10" />

        <div className="animate-marquee">
          {marqueeItems.map((solution, index) => (
            <div
              key={`${solution.slug}-${index}`}
              className="w-[270px] sm:w-[300px] lg:w-[320px] flex-shrink-0 px-3"
            >
              <div className="h-full bg-white rounded-2xl border border-gray-200/80 overflow-hidden shadow-sm hover:shadow-xl hover:border-[var(--primary)]/40 transition-all duration-300 flex flex-col">
                <Link href={`/products/${solution.slug}`} className="group flex-1 flex flex-col">
                  {/* Image */}
                  <div className="relative h-56 w-full overflow-hidden bg-gray-100">
                    <img
                      src={solution.img}
                      alt={solution.name}
                      title={solution.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white/95 text-gray-900 shadow-sm">
                      {solution.tag}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="p-5 pb-3 flex items-center justify-between gap-3 flex-1">
                    <div className="min-w-0">
                      <h3 className="text-base sm:text-lg font-semibold text-gray-900 group-hover:text-[var(--primary)] transition-colors truncate">
                        {solution.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-500 mt-0.5 line-clamp-1">
                        {solution.subtitle}
                      </p>
                    </div>
                    <span className="w-9 h-9 rounded-full bg-gray-100 group-hover:bg-[var(--primary)] text-gray-700 group-hover:text-white flex items-center justify-center flex-shrink-0 transition-all duration-300">
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </div>
                </Link>

                {/* Enquiry Button */}
                <div className="px-5 pb-5 pt-1">
                  <Link
                    href={`/contact?subject=${encodeURIComponent(solution.name)}`}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-[var(--primary)] hover:bg-[var(--primary-dark)] text-white text-sm font-semibold transition-colors shadow-sm"
                  >
                    Enquiry
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
