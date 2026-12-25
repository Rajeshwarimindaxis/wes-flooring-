'use client';

import { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay, Keyboard } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';

import 'swiper/css';
import 'swiper/css/pagination';

import './App.css';

const reviews = [
  {
    name: 'Mr. Ashish Dighe',
    role: 'Director, Sunteck, Pune',
    initials: 'AD',
    review:
      "We's Flooring Pvt. Ltd. did a great job. They were very neat and kept to the time schedule. I would highly recommend We's Flooring Pvt. Ltd.",
  },
  {
    name: 'Mr. Padmanabh Kulkarni',
    role: 'Chemsol Polymers',
    initials: 'PK',
    review:
      "My experience with We's Flooring Pvt. Ltd. was exactly as I expected as they were very professional and efficient applicators. The floor looks exactly as promised.",
  },
  {
    name: 'Vijay Navgire',
    role: 'Director, TFI services LLP',
    initials: 'VN',
    review:
      "We's Flooring Pvt. Ltd. worked as professionals, with expertise, and with good safety. We worked together and complete around 50000 sqft areas of epoxy flooring in Pune Projects.",
  },
  {
    name: 'Mr. Mahaveer Sutar',
    role: 'Morgan Stanley project',
    initials: 'MS',
    review:
      'Their attention to detail is unmatched. From the first consultation to the final finish, the team kept me updated and delivered a product PU car park flooring area 47000 sqm.',
  },
  {
    name: 'Mr. Nikunj Sharma',
    role: 'Morgan Stanley Project',
    initials: 'NS',
    review:
      'We needed a solution on a very tight timeline. The crew arrived early, coordinated with our contractors, and handed over a Dust proof coating area 3000 sqm.',
  },
  {
    name: 'Nikita Sharma',
    role: 'Homeowner, Navi Mumbai',
    initials: 'NS',
    review:
      'I love how warm and welcoming my space feels now. The polishing finish looks premium and is so easy to maintain. The entire team was kind, tidy, and professional.',
  },
];

const loopedReviews = [...reviews, ...reviews];

export default function Reviews() {
  const swiperRef = useRef<SwiperType | null>(null);

  return (
    <section className="pt-14 sm:pt-20 pb-28 sm:pb-40 bg-gradient-to-b from-gray-50/80 to-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 sm:mb-12">
          <div className="text-center md:text-left">
            <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[var(--primary)] mb-2">
              <span className="w-6 h-[2px] bg-[var(--primary)] inline-block"></span>
              Trusted Across India
            </span>
            <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900">
              Client <span className="text-[var(--primary)]">Testimonials</span>
            </h3>
            <p className="text-sm sm:text-base text-gray-600 mt-2 max-w-xl mx-auto md:mx-0">
              Don&apos;t just take our word for it. Hear from industrial, commercial, and residential clients we&apos;ve served.
            </p>
          </div>
        </div>

        {/* Clean Card Carousel */}
        <div className="relative px-4 md:px-0">
          {/* Side Navigation Controls */}
          <button
            type="button"
            onClick={() => swiperRef.current?.slidePrev()}
            aria-label="Previous testimonial"
            className="flex items-center justify-center absolute -left-1 md:-left-5 lg:-left-6 top-[calc(50%-1.5rem)] md:top-[calc(50%-1.75rem)] -translate-y-1/2 z-10 p-1.5 md:p-2.5 rounded-full border border-gray-200 bg-white text-gray-700 hover:bg-[var(--primary)] hover:text-white hover:border-[var(--primary)] shadow-md transition-all duration-200"
          >
            <ChevronLeft className="w-4 h-4 md:w-5 md:h-5" />
          </button>
          <button
            type="button"
            onClick={() => swiperRef.current?.slideNext()}
            aria-label="Next testimonial"
            className="flex items-center justify-center absolute -right-1 md:-right-5 lg:-right-6 top-[calc(50%-1.5rem)] md:top-[calc(50%-1.75rem)] -translate-y-1/2 z-10 p-1.5 md:p-2.5 rounded-full border border-gray-200 bg-white text-gray-700 hover:bg-[var(--primary)] hover:text-white hover:border-[var(--primary)] shadow-md transition-all duration-200"
          >
            <ChevronRight className="w-4 h-4 md:w-5 md:h-5" />
          </button>

          <Swiper
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            loop={true}
            speed={750}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            pagination={{ clickable: true }}
            keyboard={{ enabled: true }}
            grabCursor={true}
            modules={[Pagination, Autoplay, Keyboard]}
            className="testimonial-swiper !pb-12 md:!pb-14"
            spaceBetween={16}
            slidesPerView={1}
            breakpoints={{
              640: { slidesPerView: 1.2, spaceBetween: 20 },
              768: { slidesPerView: 2, spaceBetween: 24 },
              1024: { slidesPerView: 3, spaceBetween: 28 },
            }}
          >
            {loopedReviews.map((review, index) => (
              <SwiperSlide key={`${review.name}-${index}`} className="!h-auto">
                <div className="h-full min-h-[200px] sm:min-h-[250px] md:min-h-[290px] bg-white rounded-xl sm:rounded-2xl border border-gray-200/80 shadow-sm hover:shadow-xl hover:border-[var(--primary)]/30 transition-all duration-300 p-4 sm:p-6 md:p-7 flex flex-col justify-between">
                  <div>
                    {/* Stars */}
                    <div className="flex items-center mb-2.5 sm:mb-4">
                      <div className="flex items-center gap-0.5 sm:gap-1" aria-label="5 out of 5 stars">
                        {[...Array(5)].map((_, starIdx) => (
                          <Star
                            key={starIdx}
                            className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-amber-400 text-amber-400"
                          />
                        ))}
                      </div>
                    </div>

                    {/* Review Text */}
                    <blockquote className="text-[13px] sm:text-sm md:text-[15px] text-gray-700 leading-relaxed">
                      &ldquo;{review.review}&rdquo;
                    </blockquote>
                  </div>

                  {/* Author */}
                  <div className="flex items-center gap-3 pt-3.5 mt-4 sm:pt-5 sm:mt-6 border-t border-gray-100">
                    <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-[var(--primary)]/10 border border-[var(--primary)]/20 flex items-center justify-center flex-shrink-0">
                      <span className="text-[var(--primary)] font-bold text-xs sm:text-sm">
                        {review.initials}
                      </span>
                    </div>
                    <div className="min-w-0">
                      <h6 className="text-gray-900 font-semibold text-xs sm:text-sm md:text-base truncate">
                        {review.name}
                      </h6>
                      <p className="text-[11px] sm:text-xs md:text-sm text-gray-500 truncate">
                        {review.role}
                      </p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
