'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Footer from '@/components/Footer';
import { Award, Building2, Maximize2, X, Ruler } from 'lucide-react';

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55 } },
};

export default function CertificatesAwardsPage() {
  const [lightboxImage, setLightboxImage] = useState<{ src: string; alt: string; width: number; height: number } | null>(null);

  return (
    <>
      <Navbar />
      <Hero
        title="Certificates & Awards"
        subtitle="Milestones, client appreciation, and industry recognition earned through excellence."
        backgroundImage="/hero industries.webp"
        height="h-[320px] sm:h-[360px]"
      />

      <section className="py-16 sm:py-20 bg-gradient-to-b from-gray-50/70 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Intro */}
          <motion.div
            className="text-center max-w-2xl mx-auto mb-12 sm:mb-14"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[var(--primary)] mb-2 uppercase">
              <span className="w-6 h-[2px] bg-[var(--primary)] inline-block" />
              Recognition &amp; Milestones
              <span className="w-6 h-[2px] bg-[var(--primary)] inline-block" />
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
              Our Achievements &amp; <span className="text-[var(--primary)]">Honors</span>
            </h2>
            <p className="text-sm sm:text-base text-gray-600 mt-3">
              Trusted by leading enterprises and industry pioneers across India.
            </p>
          </motion.div>

          {/* 2-Column Showcase Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-stretch">
            {/* Card 1: Appreciation Letter */}
            <motion.article
              className="bg-white rounded-2xl border border-gray-200/80 shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden flex flex-col"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
            >
              {/* Framed Letter Image */}
              <div className="bg-gray-50 p-5 sm:p-6 border-b border-gray-100">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxImage({
                      src: '/appreciation-letter-morgan-stanley.webp',
                      alt: 'Padams appreciation letter for Morgan Stanley Goregaon car park flooring',
                      width: 1613,
                      height: 1311,
                    })
                  }
                  className="group relative block w-full aspect-[4/3] bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden cursor-zoom-in focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/40"
                  aria-label="Enlarge appreciation letter"
                >
                  <Image
                    src="/appreciation-letter-morgan-stanley.webp"
                    alt="Padams appreciation letter for Morgan Stanley Goregaon car park flooring"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-contain p-2 transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gray-900/80 text-white text-xs font-medium backdrop-blur-sm opacity-90 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-3.5 h-3.5" />
                    View Larger
                  </span>
                </button>
              </div>

              {/* Letter Details */}
              <div className="p-6 sm:p-8 flex flex-col flex-1">
                <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[var(--primary)] mb-2">
                  <Award className="w-4 h-4" />
                  <span>Client Appreciation</span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 leading-snug">
                  Appreciation Letter for Car Park Flooring
                </h3>

                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="flex items-start gap-3 p-3.5 rounded-xl bg-gray-50 border border-gray-100">
                    <div className="w-9 h-9 rounded-lg bg-[var(--primary)]/10 text-[var(--primary)] flex items-center justify-center flex-shrink-0">
                      <Building2 className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold uppercase tracking-wide text-gray-500">
                        Project
                      </p>
                      <p className="text-sm font-semibold text-gray-900">
                        Morgan Stanley, Goregaon
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3.5 rounded-xl bg-gray-50 border border-gray-100">
                    <div className="w-9 h-9 rounded-lg bg-[var(--primary)]/10 text-[var(--primary)] flex items-center justify-center flex-shrink-0">
                      <Ruler className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold uppercase tracking-wide text-gray-500">
                        Area
                      </p>
                      <p className="text-sm font-semibold text-gray-900">
                        50,000 sqm Single Order
                      </p>
                    </div>
                  </div>
                </div>

                <p className="text-sm sm:text-[15px] text-gray-600 leading-relaxed mt-5">
                  Awarded by Team Padams in recognition of dedication, teamwork, and timely
                  completion of the car park flooring project at Morgan Stanley Commerce Zone III,
                  Goregaon.
                </p>
              </div>
            </motion.article>

            {/* Card 2: Industry Connections & Recognition */}
            <motion.article
              className="bg-white rounded-2xl border border-gray-200/80 shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden flex flex-col"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
            >
              {/* Framed Photo */}
              <div className="bg-gray-50 p-5 sm:p-6 border-b border-gray-100">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxImage({
                      src: '/dr-subash-cipy.webp',
                      alt: "WE'S Flooring team with Dr. Subash Cipy, Founder of CIPY Polyurethanes",
                      width: 1168,
                      height: 900,
                    })
                  }
                  className="group relative block w-full aspect-[4/3] bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden cursor-zoom-in focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/40"
                  aria-label="Enlarge recognition photo"
                >
                  <Image
                    src="/dr-subash-cipy.webp"
                    alt="WE'S Flooring team with Dr. Subash Cipy, Founder of CIPY Polyurethanes"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gray-900/80 text-white text-xs font-medium backdrop-blur-sm opacity-90 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-3.5 h-3.5" />
                    View Larger
                  </span>
                </button>
              </div>

              {/* Recognition Details */}
              <div className="p-6 sm:p-8 flex flex-col flex-1">
                <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[var(--primary)] mb-2">
                  <Award className="w-4 h-4" />
                  <span>Industry Connections &amp; Recognition</span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 leading-snug">
                  A Proud Moment for WE&apos;S Flooring
                </h3>

                <p className="text-sm sm:text-[15px] text-gray-600 leading-relaxed mt-5">
                  A memorable moment with{' '}
                  <span className="font-semibold text-gray-900">Dr. Subash Cipy</span>, Founder of
                  CIPY Polyurethanes, now known as{' '}
                  <span className="font-semibold text-gray-900">Dr. Cipy</span> under Pidilite
                  Industries.
                </p>

                <div className="mt-6 pt-5 border-t border-gray-100 flex items-center gap-2.5 text-xs font-medium text-gray-500">
                  <span className="w-2 h-2 rounded-full bg-[var(--primary)] inline-block" />
                  <span>Building trusted partnerships with leaders in polymer flooring technology.</span>
                </div>
              </div>
            </motion.article>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxImage(null)}
            className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-white rounded-2xl shadow-2xl overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setLightboxImage(null)}
                aria-label="Close preview"
                className="absolute top-3 right-3 z-10 p-2 rounded-full bg-gray-900/75 hover:bg-[var(--primary)] text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="relative w-full max-h-[85vh] overflow-auto bg-white p-4 sm:p-6">
                <Image
                  src={lightboxImage.src}
                  alt={lightboxImage.alt}
                  width={lightboxImage.width}
                  height={lightboxImage.height}
                  className="w-full h-auto object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </>
  );
}

