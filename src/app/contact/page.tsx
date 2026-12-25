'use client';

import { motion } from 'framer-motion';
import { SITE_CONTACT, SOCIAL_ACCOUNTS } from '@/lib/siteConfig';
import { useSearchParams } from 'next/navigation';
import { useState, Suspense } from 'react';
import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';

import {
  Mail,
  Phone,
  MapPin,
  User,
  MessageSquare,
  Building2,
  Clock,
  ExternalLink,
} from 'lucide-react';

const MAPS_EMBED_URL =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3783.123456789!2d73.7438976!3d18.5374829!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0:0x0!2zMTjCsDMyJzE2LjQiTiA3M8KwNTknMjAuNCJF!5e0!3m2!1sen!2sin&markers=color:red%7C18.5374829,73.7438976';

const MAPS_LINK_URL =
  'https://www.google.com/maps/search/WE+S+FLOORING+PVT+LTD.+Vishal+more+Rimzim+Bungalow,+Near+Unique+Classes,+Old+Sangavi,+Pune+-+411027/@18.5374829,73.7438976,12z/data=!3m1!4b1?entry=ttu&g_ep=EgoyMDI1MTExMC4wIKXMDSoASAFQAw%3D%3D';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45 } },
};

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  address?: string;
  subject?: string;
  message?: string;
}

const NAME_REGEX = /^[A-Za-z\s]+$/;
const EMAIL_REGEX = /^[A-Za-z0-9._%+-]+@gmail\.com$/i;
const PHONE_REGEX = /^\d{10}$/;

function ContactForm() {
  const searchParams = useSearchParams();
  const [subject, setSubject] = useState(searchParams.get('subject') || '');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [successMsg, setSuccessMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = (): boolean => {
    const nextErrors: FormErrors = {};
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();
    const trimmedAddress = address.trim();
    const trimmedSubject = subject.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !NAME_REGEX.test(trimmedName) || trimmedName.length < 2) {
      nextErrors.name = 'Name must contain only letters and be at least 2 characters';
    }
    if (!EMAIL_REGEX.test(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid email address ending with @gmail.com';
    }
    if (!PHONE_REGEX.test(trimmedPhone)) {
      nextErrors.phone = 'Please enter a valid 10-digit mobile number (numbers only)';
    }
    if (trimmedAddress.length < 5) {
      nextErrors.address = 'Please enter your address (minimum 5 characters)';
    }
    if (trimmedSubject.length < 3) {
      nextErrors.subject = 'Please enter a subject (minimum 3 characters)';
    }
    if (trimmedMessage.length < 10) {
      nextErrors.message = 'Please enter your message (minimum 10 characters)';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const clearError = (field: keyof FormErrors) => {
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMsg('');

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    const whatsappMessage = `*New Contact Form Submission*

*Full Name:* ${name.trim()}
*Email:* ${email.trim()}
*Phone No:* ${phone.trim()}
*Address:* ${address.trim()}
*Subject:* ${subject.trim()}
*Message:* ${message.trim()}

*Sent from:* We's Flooring Pvt. Ltd. Contact Form`;

    const whatsappUrl = `https://wa.me/${SITE_CONTACT.phoneRaw}?text=${encodeURIComponent(whatsappMessage)}`;
    const emailSubject = encodeURIComponent(`Contact Form: ${subject.trim()}`);
    const emailBody = encodeURIComponent(
      `Full Name: ${name.trim()}\nEmail: ${email.trim()}\nPhone No: ${phone.trim()}\nAddress: ${address.trim()}\nSubject: ${subject.trim()}\n\nMessage:\n${message.trim()}`
    );
    const emailUrl = `mailto:${SITE_CONTACT.email}?subject=${emailSubject}&body=${emailBody}`;

    try {
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      window.open(emailUrl, '_blank', 'noopener,noreferrer');

      setName('');
      setPhone('');
      setEmail('');
      setAddress('');
      setSubject('');
      setMessage('');
      setErrors({});
      setSuccessMsg('Message Sent Successfully! We Will Get Back To You Soon.');
    } catch (error) {
      console.error('Error sending message:', error);
      alert('There was an error sending your message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Navbar />
      <Hero
        title="Contact Us"
        subtitle="Crafting perfection from the ground up. Tell us about your space."
        backgroundImage="/telephone-612061_1280.webp"
        height="h-[320px] sm:h-[360px]"
        showScrollIndicator={false}
      />

      <div className="bg-gray-50/70">
        {/* Main Contact Grid */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
            {/* Left Column: Contact Form */}
            <motion.div
              className="lg:col-span-6 bg-white rounded-2xl border border-gray-200/80 shadow-xl p-5 sm:p-8"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <motion.div variants={itemVariants}>
                <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-[var(--primary)] mb-2">
                  <span className="w-6 h-[2px] bg-[var(--primary)] inline-block"></span>
                  Get In Touch
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
                  Tell Us About Your Project
                </h2>
                <p className="text-sm sm:text-base text-gray-600 mb-6">
                  We&apos;ll get back within 1 business day. Prefer to call?{' '}
                  <a
                    href={`tel:${SITE_CONTACT.phoneRaw}`}
                    className="text-[var(--primary)] font-semibold hover:underline"
                  >
                    {SITE_CONTACT.phoneDisplay}
                  </a>
                </p>
              </motion.div>

              <motion.form className="space-y-4" variants={itemVariants} onSubmit={handleSubmit} noValidate>
                {/* 1) Full Name */}
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold text-gray-700 mb-1.5">
                    Full Name <span className="text-[var(--primary)]">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute top-1/2 -translate-y-1/2 left-3.5 text-[var(--primary)]">
                      <User className="w-4 h-4" />
                    </div>
                    <input
                      id="contact-name"
                      type="text"
                      placeholder="Full Name (letters only)"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value.replace(/[^A-Za-z\s]/g, ''));
                        clearError('name');
                      }}
                      className={`w-full pl-11 pr-4 py-3 rounded-xl bg-gray-50 placeholder-gray-500 text-gray-900 border ${
                        errors.name ? 'border-red-500' : 'border-gray-200'
                      } focus:bg-white focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/30 focus:border-[var(--primary)] transition-all`}
                      required
                    />
                  </div>
                  {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name}</p>}
                </div>

                {/* 2) Email (Validation) */}
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-semibold text-gray-700 mb-1.5">
                    Email <span className="text-[var(--primary)]">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute top-1/2 -translate-y-1/2 left-3.5 text-[var(--primary)]">
                      <Mail className="w-4 h-4" />
                    </div>
                    <input
                      id="contact-email"
                      type="email"
                      placeholder="yourname@gmail.com"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value.replace(/\s/g, ''));
                        clearError('email');
                      }}
                      className={`w-full pl-11 pr-4 py-3 rounded-xl bg-gray-50 placeholder-gray-500 text-gray-900 border ${
                        errors.email ? 'border-red-500' : 'border-gray-200'
                      } focus:bg-white focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/30 focus:border-[var(--primary)] transition-all`}
                      required
                    />
                  </div>
                  {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
                </div>

                {/* 3) Phone No (Validation) */}
                <div>
                  <label htmlFor="contact-phone" className="block text-xs font-semibold text-gray-700 mb-1.5">
                    Phone No <span className="text-[var(--primary)]">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute top-1/2 -translate-y-1/2 left-3.5 text-[var(--primary)]">
                      <Phone className="w-4 h-4" />
                    </div>
                    <input
                      id="contact-phone"
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      placeholder="10-Digit Mobile Number"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value.replace(/\D/g, '').slice(0, 10));
                        clearError('phone');
                      }}
                      className={`w-full pl-11 pr-4 py-3 rounded-xl bg-gray-50 placeholder-gray-500 text-gray-900 border ${
                        errors.phone ? 'border-red-500' : 'border-gray-200'
                      } focus:bg-white focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/30 focus:border-[var(--primary)] transition-all`}
                      required
                    />
                  </div>
                  {errors.phone && <p className="text-xs text-red-600 mt-1">{errors.phone}</p>}
                </div>

                {/* 4) Address */}
                <div>
                  <label htmlFor="contact-address" className="block text-xs font-semibold text-gray-700 mb-1.5">
                    Address <span className="text-[var(--primary)]">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute top-1/2 -translate-y-1/2 left-3.5 text-[var(--primary)]">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <input
                      id="contact-address"
                      type="text"
                      placeholder="Your Address / Site Location"
                      value={address}
                      onChange={(e) => {
                        setAddress(e.target.value);
                        clearError('address');
                      }}
                      className={`w-full pl-11 pr-4 py-3 rounded-xl bg-gray-50 placeholder-gray-500 text-gray-900 border ${
                        errors.address ? 'border-red-500' : 'border-gray-200'
                      } focus:bg-white focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/30 focus:border-[var(--primary)] transition-all`}
                      required
                    />
                  </div>
                  {errors.address && <p className="text-xs text-red-600 mt-1">{errors.address}</p>}
                </div>

                {/* 5) Subject */}
                <div>
                  <label htmlFor="contact-subject" className="block text-xs font-semibold text-gray-700 mb-1.5">
                    Subject <span className="text-[var(--primary)]">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute top-1/2 -translate-y-1/2 left-3.5 text-[var(--primary)]">
                      <MessageSquare className="w-4 h-4" />
                    </div>
                    <input
                      id="contact-subject"
                      type="text"
                      placeholder="Subject"
                      value={subject}
                      onChange={(e) => {
                        setSubject(e.target.value);
                        clearError('subject');
                      }}
                      className={`w-full pl-11 pr-4 py-3 rounded-xl bg-gray-50 placeholder-gray-500 text-gray-900 border ${
                        errors.subject ? 'border-red-500' : 'border-gray-200'
                      } focus:bg-white focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/30 focus:border-[var(--primary)] transition-all`}
                      required
                    />
                  </div>
                  {errors.subject && <p className="text-xs text-red-600 mt-1">{errors.subject}</p>}
                </div>

                {/* 6) Message */}
                <div>
                  <label htmlFor="contact-message" className="block text-xs font-semibold text-gray-700 mb-1.5">
                    Message <span className="text-[var(--primary)]">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute top-3.5 left-3.5 text-[var(--primary)]">
                      <MessageSquare className="w-4 h-4" />
                    </div>
                    <textarea
                      id="contact-message"
                      placeholder="Tell Us About Your Space, Timelines, And Goals"
                      rows={4}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        clearError('message');
                      }}
                      className={`w-full pl-11 pr-4 py-3 rounded-xl bg-gray-50 placeholder-gray-500 text-gray-900 border ${
                        errors.message ? 'border-red-500' : 'border-gray-200'
                      } focus:bg-white focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/30 focus:border-[var(--primary)] transition-all`}
                      required
                    />
                  </div>
                  {errors.message && <p className="text-xs text-red-600 mt-1">{errors.message}</p>}
                </div>

                {successMsg && (
                  <p className="text-sm font-medium text-green-700 bg-green-50 border border-green-200 rounded-xl px-4 py-2.5">
                    {successMsg}
                  </p>
                )}

                {/* Submit Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full rounded-xl bg-[var(--primary)] hover:bg-[var(--primary-dark)] text-white font-semibold py-3.5 shadow-md hover:shadow-lg hover:cursor-pointer transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </button>
                </div>
              </motion.form>
            </motion.div>

            {/* Right Column: Company Info, Contact Details, Social Media & Map */}
            <motion.div
              className="lg:col-span-6 space-y-5"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {/* Company Name & Hours Card */}
              <motion.div
                variants={itemVariants}
                className="bg-white rounded-2xl border border-gray-200/80 border-l-4 border-l-[var(--primary)] p-6 shadow-sm"
              >
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-[var(--primary)]/10 text-[var(--primary)] flex items-center justify-center flex-shrink-0">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">We&apos;s Flooring Pvt. Ltd.</h3>
                    <p className="text-sm text-gray-600 mt-0.5">
                      Industrial, Commercial &amp; Residential Flooring Solutions
                    </p>
                    <p className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-500 mt-2">
                      <Clock className="w-3.5 h-3.5 text-[var(--primary)]" />
                      <span>Mon – Sat: 9:30 AM – 6:30 PM</span>
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Phone & Email Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <motion.a
                  href={`tel:${SITE_CONTACT.phoneRaw}`}
                  variants={itemVariants}
                  whileHover={{ y: -2 }}
                  className="group bg-white rounded-2xl border border-gray-200/80 p-5 shadow-sm hover:shadow-md hover:border-[var(--primary)]/40 transition-all flex items-center gap-3.5"
                >
                  <div className="w-10 h-10 rounded-xl bg-[var(--primary)]/10 text-[var(--primary)] group-hover:bg-[var(--primary)] group-hover:text-white flex items-center justify-center flex-shrink-0 transition-colors">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-semibold tracking-wide text-gray-500">Phone</div>
                    <div className="font-semibold text-gray-900 group-hover:text-[var(--primary)] transition-colors truncate">
                      {SITE_CONTACT.phoneDisplay}
                    </div>
                  </div>
                </motion.a>

                <motion.a
                  href={`mailto:${SITE_CONTACT.email}`}
                  variants={itemVariants}
                  whileHover={{ y: -2 }}
                  className="group bg-white rounded-2xl border border-gray-200/80 p-5 shadow-sm hover:shadow-md hover:border-[var(--primary)]/40 transition-all flex items-center gap-3.5"
                >
                  <div className="w-10 h-10 rounded-xl bg-[var(--primary)]/10 text-[var(--primary)] group-hover:bg-[var(--primary)] group-hover:text-white flex items-center justify-center flex-shrink-0 transition-colors">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-semibold tracking-wide text-gray-500">Email</div>
                    <div className="font-semibold text-gray-900 group-hover:text-[var(--primary)] transition-colors truncate">
                      {SITE_CONTACT.email}
                    </div>
                  </div>
                </motion.a>
              </div>

              {/* Address Card */}
              <motion.a
                href={MAPS_LINK_URL}
                target="_blank"
                rel="noopener noreferrer"
                variants={itemVariants}
                whileHover={{ y: -2 }}
                className="group block bg-white rounded-2xl border border-gray-200/80 p-5 shadow-sm hover:shadow-md hover:border-[var(--primary)]/40 transition-all"
              >
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[var(--primary)]/10 text-[var(--primary)] group-hover:bg-[var(--primary)] group-hover:text-white flex items-center justify-center flex-shrink-0 transition-colors mt-0.5">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-semibold tracking-wide text-gray-500">Office Address</div>
                    <div className="text-sm sm:text-base font-medium text-gray-800 group-hover:text-[var(--primary)] transition-colors mt-0.5 leading-relaxed">
                      {SITE_CONTACT.address}
                    </div>
                  </div>
                </div>
              </motion.a>

              {/* Social Media Card */}
              <motion.div
                variants={itemVariants}
                className="bg-white rounded-2xl border border-gray-200/80 p-5 shadow-sm flex flex-wrap items-center justify-between gap-4"
              >
                <div>
                  <div className="text-xs font-semibold tracking-wide text-gray-500">Social Media</div>
                  <p className="text-sm font-semibold text-gray-900 mt-0.5">Connect with We&apos;s Flooring Pvt. Ltd.</p>
                </div>
                <div className="flex items-center gap-2.5">
                  {SOCIAL_ACCOUNTS.map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Connect on ${social.name}`}
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-gray-50 hover:bg-[var(--primary)] text-gray-800 hover:text-white border border-gray-200 hover:border-[var(--primary)] text-sm font-medium transition-all duration-200"
                    >
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d={social.path} />
                      </svg>
                      <span>{social.name}</span>
                    </a>
                  ))}
                </div>
              </motion.div>

              {/* Google Map */}
              <motion.div
                variants={itemVariants}
                className="bg-white rounded-2xl border border-gray-200/80 p-3 shadow-sm"
              >
                <div className="rounded-xl overflow-hidden border border-gray-200">
                  <iframe
                    title="We's Flooring Pvt. Ltd. Location"
                    src={MAPS_EMBED_URL}
                    width="100%"
                    height="260"
                    style={{ border: 0 }}
                    loading="lazy"
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
                <div className="pt-2.5 px-1 flex items-center justify-between">
                  <span className="text-xs text-gray-500">Old Sangavi, Pune, Maharashtra 411027</span>
                  <a
                    href={MAPS_LINK_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--primary)] hover:underline"
                  >
                    <span>Get Directions</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}

export default function ContactPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
      <ContactForm />
    </Suspense>
  );
}
