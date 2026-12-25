'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { MapPin, Phone, Mail, ExternalLink } from 'lucide-react';
import { SITE_CONTACT, SOCIAL_ACCOUNTS } from '@/lib/siteConfig';

const footerVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

const USEFUL_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/certificates-awards', label: 'Certificates & Awards' },
  { href: '/products-services', label: 'Products & Services' },
  { href: '/industries', label: 'Industries' },
  { href: '/projects', label: 'Gallery' },
  { href: '/customer-reviews', label: 'Customer Reviews' },
  { href: '/contact', label: 'Contact Us' },
];

const MAPS_EMBED_URL =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3782.041284661426!2d73.81948157519322!3d18.57217738253126!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2bf05a43aefd3%3A0x28e7a6bad36910d2!2sWES%20Flooring%20Pvt%20Ltd!5e0!3m2!1sen!2sin!4v1798015391711!5m2!1sen!2sin';

const MAPS_LINK_URL =
  'https://www.google.com/maps/search/WE+S+FLOORING+PVT+LTD.+Vishal+more+Rimzim+Bungalow,+Near+Unique+Classes,+Old+Sangavi,+Pune+-+411027/@18.5374829,73.7438976,12z/data=!3m1!4b1?entry=ttu&g_ep=EgoyMDI1MTExMC4wIKXMDSoASAFQAw%3D%3D';

const GOOGLE_REVIEW_URL = 'https://g.page/r/CdIQadO6pucoEBM/review';

export default function Footer() {
  return (
    <footer className="bg-[#0e0e0e] text-white border-t-4 border-[var(--primary)] pt-14 pb-10 relative overflow-hidden">
      {/* Subtle Flooring Texture Background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Image
          src="/floor polishing.webp"
          alt="Polished Concrete Flooring Background"
          title="Polished Concrete Flooring Background"
          fill
          sizes="100vw"
          className="object-cover opacity-30 grayscale contrast-125"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/75 to-black/90" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Main 4-Column Content Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 pb-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={footerVariants}
        >
          {/* Column 1: Brand & Socials */}
          <div>
            <Link
              href="/"
              className="inline-block bg-white rounded-xl px-4 py-2.5 shadow-md mb-4"
            >
              <Image
                src="/logo.webp"
                alt="We's Flooring Pvt. Ltd. Logo"
                title="We's Flooring Pvt. Ltd. Logo"
                width={90}
                height={55}
                className="h-12 w-auto object-contain"
              />
            </Link>
            <p className="text-gray-300 text-sm leading-relaxed mb-5">
              Grounded in Quality. Designed for Life. Delivering industrial, commercial, and residential epoxy, PU &amp; seamless flooring systems across India.
            </p>
            <div className="flex items-center gap-2.5">
              {SOCIAL_ACCOUNTS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Follow us on ${social.name}`}
                  title={social.name}
                  className="p-2.5 rounded-lg bg-white/10 hover:bg-[var(--primary)] text-white transition-all duration-200 hover:-translate-y-0.5"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d={social.path} />
                  </svg>
                </a>
              ))}
            </div>

            {/* Review Us On Google */}
            <a
              href={GOOGLE_REVIEW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 bg-white hover:bg-gray-50 text-gray-900 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold shadow-md hover:shadow-lg border border-transparent hover:border-[var(--primary)] transition-all duration-200 hover:-translate-y-0.5"
            >
              <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z" />
                <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z" />
                <path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z" />
                <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z" />
              </svg>
              <span>Review Us On Google</span>
              <span className="text-amber-500 text-xs tracking-tight" aria-hidden="true">★★★★★</span>
            </a>
          </div>

          {/* Column 2: Useful Links */}
          <div>
            <h4 className="text-lg font-semibold text-[var(--primary)] mb-5">Useful Links</h4>
            <ul className="space-y-2.5">
              {USEFUL_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-[var(--primary)] transition-colors duration-200 text-sm inline-flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--primary)] opacity-75 group-hover:opacity-100 transition-opacity"></span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div>
            <h4 className="text-lg font-semibold text-[var(--primary)] mb-5">Contact Info</h4>
            <div className="space-y-4 text-sm text-gray-300">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[var(--primary)] mt-1 flex-shrink-0" />
                <p className="leading-relaxed">
                  {SITE_CONTACT.address}
                </p>
              </div>
              <a
                href={`tel:${SITE_CONTACT.phoneRaw}`}
                className="flex items-center gap-3 hover:text-[var(--primary)] transition-colors"
              >
                <Phone className="w-4 h-4 text-[var(--primary)] flex-shrink-0" />
                <span>{SITE_CONTACT.phoneDisplay}</span>
              </a>
              <a
                href={`mailto:${SITE_CONTACT.email}`}
                className="flex items-center gap-3 hover:text-[var(--primary)] transition-colors"
              >
                <Mail className="w-4 h-4 text-[var(--primary)] flex-shrink-0" />
                <span>{SITE_CONTACT.email}</span>
              </a>
            </div>
          </div>

          {/* Column 4: Location Map */}
          <div>
            <h4 className="text-lg font-semibold text-[var(--primary)] mb-5">Location Map</h4>
            <div className="rounded-xl overflow-hidden border border-white/15 shadow-lg bg-black/40">
              <iframe
                title="We's Flooring Pvt. Ltd. Location Map"
                src={MAPS_EMBED_URL}
                width="100%"
                height="185"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
            <a
              href={MAPS_LINK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-gray-300 hover:text-[var(--primary)] mt-2.5 transition-colors"
            >
              <span>View Larger Map</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div
          className="border-t border-white/10 pt-8 text-center flex flex-col items-center gap-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={footerVariants}
        >
          <p className="text-gray-300 text-sm">
            © 2026 We&apos;s Flooring Pvt. Ltd. All Rights Reserved.
          </p>
          <a
            href="https://mindaxisinnovation.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 group"
            aria-label="Developed By MindAxis Innovation Pvt Ltd"
          >
            <span className="text-gray-300 text-sm group-hover:text-[var(--primary)] transition-colors">
              Developed By
            </span>
            <span className="bg-white rounded-md px-3 py-1.5 shadow-md group-hover:shadow-lg transition-shadow inline-flex items-center">
              <Image
                src="/mindaxis-logo.webp"
                alt="MindAxis Innovation Pvt Ltd"
                title="MindAxis Innovation Pvt Ltd"
                width={145}
                height={42}
                className="h-8 w-auto object-contain"
              />
            </span>
          </a>
        </motion.div>
      </div>
    </footer>
  );
}
