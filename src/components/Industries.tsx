'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const industries = [
  {
    name: 'Power',
    description: 'Electrical & Power Systems',
    image: '/industries/power.webp',
  },
  {
    name: 'Electronics & IT',
    description: 'Technology Solutions',
    image: '/industries/electronics-it.webp',
  },
  {
    name: 'Pharma & Food',
    description: 'Healthcare & Food Processing',
    image: '/industries/pharma-food.webp',
  },
  {
    name: 'Chemical & Fertilizer',
    description: 'Industrial Chemicals',
    image: '/industries/chemical-fertilizer.webp',
  },
  {
    name: 'Airport',
    description: 'Aviation Infrastructure',
    image: '/industries/airport.webp',
  },
  {
    name: 'Automotives',
    description: 'Vehicle Manufacturing',
    image: '/industries/automotives.webp',
  },
  {
    name: 'Paper & Packaging',
    description: 'Manufacturing Industry',
    image: '/industries/paper-packaging.webp',
  },
  {
    name: 'Engineering',
    description: 'Engineering Services',
    image: '/industries/engineering.webp',
  },
  {
    name: 'Commercial',
    description: 'Business Spaces',
    image: '/industries/commercial.webp',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export default function Industries() {
  return (
    <section className="py-24 bg-gradient-to-br from-gray-50 via-white to-gray-50 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23f3f4f6' fill-opacity='0.4'%3E%3Cpath d='M20 20c0-5.5-4.5-10-10-10s-10 4.5-10 10 4.5 10 10 10 10-4.5 10-10zm10 0c0-5.5-4.5-10-10-10s-10 4.5-10 10 4.5 10 10 10 10-4.5 10-10z'/%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-6xl font-bold text-black mb-6">
            Sectors &amp;
            <span className="block text-[var(--primary)]">Applications</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Engineered epoxy, PU, and protective floor systems tailored to each facility&apos;s operational demands.
          </p>
        </motion.div>

        {/* Grid Layout */}
        <motion.div
          className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 lg:gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {industries.map((industry) => (
            <motion.div
              key={industry.name}
              variants={itemVariants}
              className="group relative bg-white rounded-xl sm:rounded-2xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-xl hover:border-[var(--primary)]/35 transition-all duration-300"
              whileHover={{ y: -5 }}
            >
              {/* Sector Image */}
              <div className="relative h-32 sm:h-48 lg:h-52 w-full overflow-hidden bg-gray-100">
                <Image
                  src={industry.image}
                  alt={`${industry.name} - ${industry.description}`}
                  title={`${industry.name} - ${industry.description}`}
                  fill
                  sizes="(max-width: 768px) 50vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
              </div>

              {/* Content */}
              <div className="p-3 sm:p-5 lg:p-6">
                <h3 className="text-sm sm:text-lg lg:text-xl font-bold text-gray-900 mb-1 group-hover:text-[var(--primary)] transition-colors leading-snug">
                  {industry.name}
                </h3>
                <p className="text-gray-600 text-[11px] sm:text-sm lg:text-base leading-snug sm:leading-relaxed">
                  {industry.description}
                </p>
              </div>

              {/* Animated Bottom Border */}
              <div className="absolute bottom-0 left-0 w-0 h-1 bg-[var(--primary)] group-hover:w-full transition-all duration-500"></div>
            </motion.div>
          ))}
        </motion.div>

        {/* Call to Action */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <p className="text-lg text-gray-600 mb-6">
            Don&apos;t see your industry? We customize solutions for any sector.
          </p>
          <motion.a
            href="/contact"
            className="inline-block bg-[var(--primary)] text-white px-6 py-3 rounded-lg text-lg font-semibold border-2 border-[var(--primary)] hover:bg-white hover:text-black transition-all duration-300 shadow-lg hover:shadow-xl"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Get Custom Solution
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
