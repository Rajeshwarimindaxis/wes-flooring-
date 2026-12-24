'use client';

import { useState } from 'react';
import Script from 'next/script';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Star, Download, Copy, Check, ExternalLink } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Footer from '@/components/Footer';
import { SITE_CONTACT } from '@/lib/siteConfig';

const GOOGLE_REVIEW_URL = 'https://g.page/r/CdIQadO6pucoEBM/review';
const WHATSAPP_URL = `https://wa.me/${SITE_CONTACT.phoneRaw.replace('+', '')}?text=${encodeURIComponent(
  SITE_CONTACT.whatsappMessage
)}`;

const REVIEW_TEMPLATES = [
  {
    category: 'Epoxy Flooring',
    text: "Great experience with We's Flooring Pvt. Ltd.! The epoxy flooring finish is smooth, glossy, and durable. The team was punctual, professional, and completed the project on schedule. Highly recommended!",
  },
  {
    category: 'PU Car Park Coating',
    text: "We hired We's Flooring Pvt. Ltd. for our PU car park deck coating. Excellent workmanship, neat markings, and strict adherence to safety and quality standards. Highly recommended!",
  },
  {
    category: 'Industrial Flooring',
    text: "Very impressed with We's Flooring Pvt. Ltd. Their technical knowledge, surface preparation, and timely handover for our industrial floor exceeded expectations. Great value for money!",
  },
  {
    category: 'Polishing & Coating',
    text: "Outstanding floor polishing and dust-proof coating service from We's Flooring Pvt. Ltd. The site was left clean and the final floor looks premium and easy to maintain!",
  },
];

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function CustomerReviewsPage() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const selectedTemplate = REVIEW_TEMPLATES[selectedIndex];

  const copyText = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const handleCopyAndOpen = async () => {
    await copyText(selectedTemplate.text);
    window.open(GOOGLE_REVIEW_URL, '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <Script src="https://elfsightcdn.com/platform.js" strategy="afterInteractive" />
      <Navbar />
      <Hero
        title="Customer Reviews"
        subtitle="See what our industrial, commercial, and residential clients say about us on Google."
        backgroundImage="/hero industries.webp"
        height="h-[300px] sm:h-[340px]"
      />

      <section className="py-12 sm:py-16 bg-[#f7f2ec]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-start">
            {/* Left Column: QR Standee Card + 1-Click 5-Star Review Helper */}
            <div className="lg:col-span-5 xl:col-span-4 space-y-6">
              {/* Google QR Standee Card */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                className="bg-white rounded-3xl border-[3px] border-[#eedfcc] shadow-lg p-7 sm:p-8 flex flex-col items-center text-center"
              >
                <p className="text-sm sm:text-base font-medium text-gray-800 mb-3">
                  Thanks for Visiting Us Today
                </p>

                {/* Google Wordmark */}
                <div className="text-4xl font-semibold tracking-tight select-none mb-2" aria-label="Google">
                  <span className="text-[#4285F4]">G</span>
                  <span className="text-[#EA4335]">o</span>
                  <span className="text-[#FBBC05]">o</span>
                  <span className="text-[#4285F4]">g</span>
                  <span className="text-[#34A853]">l</span>
                  <span className="text-[#EA4335]">e</span>
                </div>

                {/* 5 Gold Stars */}
                <div className="flex items-center justify-center gap-1.5 mb-3" aria-label="5 stars">
                  {[...Array(5)].map((_, idx) => (
                    <Star
                      key={idx}
                      className="w-6 h-6 fill-[#FBBC05] text-[#FBBC05]"
                    />
                  ))}
                </div>

                <p className="text-sm sm:text-[15px] font-bold text-gray-900 mb-6">
                  Scan the QR to leave us a review!
                </p>

                {/* QR Frame with Minimal Scan Icon */}
                <div className="flex items-center justify-center gap-3 w-full mb-5">
                  <svg
                    className="hidden sm:block w-14 h-16 text-gray-800 flex-shrink-0"
                    viewBox="0 0 64 80"
                    fill="none"
                    aria-hidden="true"
                  >
                    <rect x="14" y="6" width="36" height="62" rx="7" stroke="currentColor" strokeWidth="2.5" />
                    <line x1="28" y1="12" x2="36" y2="12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    <path d="M22 30v-4h4M42 30v-4h-4M22 46v4h4M42 46v4h-4" stroke="#4285F4" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                    <rect x="26" y="31" width="12" height="12" rx="1.5" fill="currentColor" />
                    <circle cx="32" cy="61" r="2" fill="currentColor" />
                  </svg>

                  <a
                    href={GOOGLE_REVIEW_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Open Google Review Page"
                    className="block bg-white rounded-2xl border border-[#efe6d9] shadow-md p-2.5 hover:shadow-lg transition-shadow"
                  >
                    <Image
                      src="/wes-google-review-qr.webp"
                      alt="WES Flooring Pvt Ltd Google Review QR Code"
                      width={210}
                      height={210}
                      className="w-44 h-44 sm:w-48 sm:h-48 object-contain"
                      priority
                    />
                  </a>
                </div>

                <p className="text-xs sm:text-sm font-semibold text-gray-800">
                  WES Flooring Pvt. Ltd.
                </p>
                <a
                  href="https://wesflooring.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs sm:text-sm text-gray-500 underline underline-offset-4 hover:text-[var(--primary)] transition-colors mt-1"
                >
                  www.wesflooring.com
                </a>

                {/* Google 4-Color Divider Bar */}
                <div className="w-full h-1 rounded-full overflow-hidden flex mt-6 mb-5">
                  <span className="flex-1 bg-[#EA4335]" />
                  <span className="flex-1 bg-[#34A853]" />
                  <span className="flex-1 bg-[#FBBC05]" />
                  <span className="flex-1 bg-[#4285F4]" />
                </div>

                <a
                  href="/wes-google-review-qr.pdf"
                  download="WES-Flooring-Google-Review-QR.pdf"
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-gray-700 hover:text-[var(--primary)] transition-colors"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Printable Standee Card</span>
                </a>
              </motion.div>

              {/* 1-Click 5-Star Review Helper Card */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                className="bg-[#faf6f0] rounded-3xl border border-[#e5d8c7] shadow-md p-6 sm:p-7"
              >
                <div className="text-center mb-5">
                  <h3 className="text-xl sm:text-2xl font-semibold text-gray-900 font-serif">
                    1-Click 5-Star Review Helper
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 mt-1.5 leading-relaxed">
                    Click below to copy your pre-written review and open Google in 1 click:
                  </p>
                </div>

                <div className="bg-white rounded-2xl border border-[#ece3d6] p-4 shadow-sm">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-gray-900">
                      <Star className="w-4 h-4 fill-[#FBBC05] text-[#FBBC05]" />
                      Pre-written 5-Star Review:
                    </span>
                    <button
                      type="button"
                      onClick={() => copyText(selectedTemplate.text)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-600 hover:text-[var(--primary)] transition-colors cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-green-600" />
                          <span className="text-green-600">Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy Text</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Category Tabs */}
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {REVIEW_TEMPLATES.map((template, index) => {
                      const isActive = index === selectedIndex;
                      return (
                        <button
                          key={template.category}
                          type="button"
                          onClick={() => {
                            setSelectedIndex(index);
                            setCopied(false);
                          }}
                          className={`px-3 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                            isActive
                              ? 'bg-gray-900 text-white shadow-sm'
                              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                          }`}
                        >
                          {template.category}
                        </button>
                      );
                    })}
                  </div>

                  {/* Preview Box */}
                  <div className="bg-gray-50 border border-gray-100 rounded-xl p-3.5">
                    <p className="text-xs sm:text-sm text-gray-700 italic leading-relaxed">
                      &ldquo;{selectedTemplate.text}&rdquo;
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyAndOpen}
                  className="w-full mt-4 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-gray-900 hover:bg-[var(--primary)] text-white text-sm font-semibold shadow-md transition-all cursor-pointer"
                >
                  <span>{copied ? 'Copied! Opening Google...' : 'Copy & Open Google Reviews'}</span>
                  <ExternalLink className="w-4 h-4" />
                </button>
              </motion.div>
            </div>

            {/* Right Column: Live Elfsight Google Reviews Card */}
            <motion.div
              className="lg:col-span-7 xl:col-span-8"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
            >
              <div className="bg-[#fdfbf8] rounded-3xl border border-[#e8dccb] shadow-lg p-6 sm:p-9">
                <div className="text-center mb-6">
                  <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#f3eadc] border border-[#e5d6be] text-xs font-semibold text-gray-800 mb-3">
                    <Star className="w-3.5 h-3.5 fill-[#FBBC05] text-[#FBBC05]" />
                    Real Google Reviews
                  </span>
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 font-serif">
                    What Our Happy Customers Say
                  </h2>
                  <p className="text-sm sm:text-base text-gray-600 mt-2">
                    Live verified reviews and ratings directly from our Google Business Profile
                  </p>
                </div>

                {/* Elfsight Google Reviews Widget */}
                <div className="w-full">
                  <div
                    className="elfsight-app-709f4303-83bc-4a47-a429-19091a353fee"
                    data-elfsight-app-lazy
                  />
                </div>

                {/* Divider & WhatsApp CTA */}
                <div className="mt-8 pt-7 border-t border-[#ece3d6] flex justify-center">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white text-sm sm:text-base font-semibold shadow-md hover:shadow-lg transition-all hover:-translate-y-0.5"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488" />
                    </svg>
                    <span>Enquire on WhatsApp</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
