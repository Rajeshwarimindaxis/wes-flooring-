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
      <div className="flex justify-center py-12 bg-white" style={{ marginTop: "-120px" }}>
        <div className="bg-white rounded-2xl p-6 w-4/5 max-w-4xl mx-4 shadow-2xl border border-gray-200 text-center">
          <h3 className="text-2xl md:text-3xl font-bold text-black mb-3">
            Ready to Transform Your Space?
          </h3>
          <p className="text-lg text-gray-700 mb-6">
            Get in touch with our experts for a free consultation and quote
          </p>
          <a
            href="/contact"
            className="inline-block bg-[#e13403] text-white px-8 py-3 rounded-lg text-lg font-semibold border-2 border-[#e13403] hover:bg-white hover:text-black transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Contact Us Today
          </a>
        </div>
      </div>
      <Footer />
    </>
  );
}
