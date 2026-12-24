'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { CheckCircle, Star, Truck } from 'lucide-react';

const aboutVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6 } },
};

export default function About() {

  return (
    <section id="about" className="py-12 bg-white relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gold/5 to-transparent animate-pulse"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="p-4 lg:p-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={aboutVariants}
        >
            <motion.div
              className="grid lg:grid-cols-2 gap-8 items-center"
              variants={aboutVariants}
            >
            <motion.div variants={itemVariants} className="space-y-6">
              <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden shadow-2xl mx-auto">
                <Image
                  src="/about-showcase.webp"
                  alt="We's Flooring industrial and commercial flooring showcase"
                  title="We's Flooring Industrial And Commercial Flooring Showcase"
                  fill
                  className="object-cover"
                />
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold text-black">
                About Us
              </h2>
              <blockquote className="text-xl italic text-gray-500 font-medium border-l-4 border-red-500 pl-4 my-6">
                "Where every step tells a story of quality and craftsmanship."
              </blockquote>
              <p className="text-lg text-black leading-relaxed">
                We began our journey in the year 2020, with an aim of becoming a successful business, later the running wheel of time taught us to aim higher. Now we aspire to become a leader in the coating industry and spread across different locations in India. Located in Pune, since its inception We&apos;s Flooring Pvt. Ltd. has been providing matchless service to its clients while adhering strictly to quality and delivery timelines. We&apos;s Flooring Pvt. Ltd. has become the synonym for the best flooring solution provider in the vicinity of Pune.
              </p>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
