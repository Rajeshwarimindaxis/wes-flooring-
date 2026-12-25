'use client';

import Link from 'next/link';

import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import ProductShowcase from '@/components/ProductShowcase';
import CatalogBanner from '@/components/CatalogBanner';
import Reviews from '@/components/Reviews';

import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero enableSlider={true} compact={true} />
      <About />
      <div className="flex justify-center mt-0 mb-0">
        <Link
          href="/about"
          className="inline-block bg-[#e13403] text-white px-8 py-3 rounded-lg text-lg font-semibold border-2 border-[#e13403] hover:bg-white hover:text-black transition-all duration-300 shadow-lg hover:shadow-xl"
        >
          Learn More
        </Link>
      </div>
      <ProductShowcase />
      <CatalogBanner />
      <Reviews />
      <div className="relative z-10 flex justify-center py-8 sm:py-12 px-4 bg-white -mt-20 sm:-mt-28">
        <div className="bg-white rounded-2xl p-6 sm:p-8 w-full max-w-4xl shadow-2xl border border-gray-200 text-center">
          <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-black mb-2 sm:mb-3">
            Ready to Transform Your Space?
          </h3>
          <p className="text-sm sm:text-base md:text-lg text-gray-700 mb-5 sm:mb-6">
            Get in touch with our experts for a free consultation and quote
          </p>
          <a
            href="/contact"
            className="inline-block bg-[#e13403] text-white px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg text-sm sm:text-base md:text-lg font-semibold border-2 border-[#e13403] hover:bg-white hover:text-black transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Contact Us Today
          </a>
        </div>
      </div>
      <Footer />
    </>
  );
}
