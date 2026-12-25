'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Breadcrumb from '@/components/Breadcrumb';

const heroVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, staggerChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const HOME_SLIDES = [
  {
    src: '/home-hero-1.webp',
    alt: 'Industrial blue and green epoxy warehouse flooring systems',
  },
  {
    src: '/home-hero-2.webp',
    alt: 'Commercial parking deck and industrial epoxy flooring',
  },
  {
    src: '/home-hero-3.webp',
    alt: 'Floor resurfacing, repair, and high-gloss epoxy coatings',
  },
];

interface HeroProps {
  title?: string;
  subtitle?: string;
  backgroundImage?: string;
  height?: string;
  enableSlider?: boolean;
  compact?: boolean;
  showScrollIndicator?: boolean;
}

export default function Hero({
  title = 'Transform Your Space from the Ground Up.',
  subtitle = 'Premium craftsmanship meets timeless style. Explore our range of protective flooring coatings and surface finishes.',
  backgroundImage = 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1920&h=1080&fit=crop',
  height = 'h-[28rem]',
  enableSlider = false,
  compact = false,
  showScrollIndicator = true,
}: HeroProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    if (enableSlider && HOME_SLIDES.length > 1) {
      const interval = setInterval(() => {
        setCurrentImageIndex((prev) => (prev + 1) % HOME_SLIDES.length);
      }, 5000);

      return () => clearInterval(interval);
    }
  }, [enableSlider]);

  const goToPrev = () => {
    setCurrentImageIndex((prev) => (prev - 1 + HOME_SLIDES.length) % HOME_SLIDES.length);
  };

  const goToNext = () => {
    setCurrentImageIndex((prev) => (prev + 1) % HOME_SLIDES.length);
  };

  // Compact Home Hero: uniform 5:2 stage directly below fixed TopBar + Navbar
  if (compact && enableSlider) {
    return (
      <section id="home" className="relative w-full pt-[118px] sm:pt-[120px] bg-[#09090b] overflow-hidden">
        <div className="relative w-full aspect-[1785/793] min-h-[210px] sm:min-h-[280px] max-h-[820px] mx-auto overflow-hidden bg-[#09090b]">
          {HOME_SLIDES.map((slide, index) => (
            <div
              key={slide.src}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                index === currentImageIndex ? 'opacity-100' : 'opacity-0 pointer-events-none'
              }`}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                title={slide.alt}
                fill
                sizes="100vw"
                className="object-cover object-left"
                priority={index === 0}
              />
            </div>
          ))}

          {/* Clean Boxless Editorial Typography - Centered Above Inset Cards */}
          <div className="absolute top-[11%] sm:top-[12%] md:top-[13%] left-[5%] sm:left-[6%] z-10 w-[62%] sm:w-[50%] text-center text-white pointer-events-none">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex flex-col items-center"
            >
              <p className="text-[8px] sm:text-xs tracking-wider text-white/90 font-semibold mb-0.5 sm:mb-1 inline-flex items-center justify-center gap-1 sm:gap-2 drop-shadow-[0_2px_6px_rgba(0,0,0,0.85)]">
                <span className="w-2.5 sm:w-5 h-[2px] bg-[var(--primary)] inline-block"></span>
                Commercial &amp; Residential
                <span className="w-2.5 sm:w-5 h-[2px] bg-[var(--primary)] inline-block"></span>
              </p>
              <h1 className="text-[11px] sm:text-xl md:text-2xl lg:text-3xl font-bold tracking-tight text-white leading-tight sm:leading-snug drop-shadow-[0_3px_14px_rgba(0,0,0,0.85)]">
                Premier Flooring Solutions In India
              </h1>
              <p className="hidden sm:block text-xs md:text-sm lg:text-base font-light text-white/95 mt-1 drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
                Precision Epoxy, PU &amp; Seamless Surfaces
              </p>
            </motion.div>
          </div>

          {/* Slide Controls & Dots */}
          {HOME_SLIDES.length > 1 && (
            <div className="absolute bottom-2 sm:bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center justify-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={goToPrev}
                aria-label="Previous hero slide"
                className="p-1 sm:p-1.5 rounded-full bg-black/55 hover:bg-[var(--primary)] text-white/90 hover:text-white backdrop-blur-sm border border-white/20 transition-all"
              >
                <ChevronLeft className="w-3 h-3 sm:w-4 sm:h-4" />
              </button>
              <div className="flex items-center gap-1.5 sm:gap-2">
                {HOME_SLIDES.map((slide, index) => (
                  <button
                    key={slide.src}
                    type="button"
                    onClick={() => setCurrentImageIndex(index)}
                    aria-label={`Go to slide ${index + 1}`}
                    className={`h-1.5 sm:h-2 rounded-full transition-all duration-300 ${
                      index === currentImageIndex
                        ? 'w-5 sm:w-7 bg-[var(--primary)]'
                        : 'w-1.5 sm:w-2 bg-white/55 hover:bg-white/85'
                    }`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={goToNext}
                aria-label="Next hero slide"
                className="p-1 sm:p-1.5 rounded-full bg-black/55 hover:bg-[var(--primary)] text-white/90 hover:text-white backdrop-blur-sm border border-white/20 transition-all"
              >
                <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4" />
              </button>
            </div>
          )}
        </div>
      </section>
    );
  }

  // Standard Hero for inner pages
  return (
    <section id="home" className={`relative ${height} pt-[110px] sm:pt-[114px] pb-4 flex flex-col items-center justify-between overflow-hidden bg-[#09090b]`}>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="absolute inset-0 z-0"
      >
        <Image
          src={backgroundImage}
          alt={title}
          title={title}
          fill
          sizes="100vw"
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/45" />
      </motion.div>

      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 pt-2">
        <Breadcrumb variant="hero" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 my-auto pb-4 text-center text-white">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={heroVariants}
        >
          <motion.h1
            className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 drop-shadow-lg"
            variants={itemVariants}
          >
            {title}
          </motion.h1>
          <motion.p
            className="text-sm sm:text-base md:text-lg max-w-xl mx-auto text-white/90 drop-shadow-md"
            variants={itemVariants}
          >
            {subtitle}
          </motion.p>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      {showScrollIndicator && (
        <motion.div
          className="absolute bottom-2 left-1/2 transform -translate-x-1/2 z-10"
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <svg className="w-4 h-4 text-white/85" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </motion.div>
      )}
    </section>
  );
}
