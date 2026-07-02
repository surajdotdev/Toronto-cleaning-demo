'use client';

import React from 'react';

interface ReviewItem {
  id: number;
  name: string;
  role: string;
  quote: string;
  initials: string;
  rating: number;
  location: string;
}

export const Reviews: React.FC = () => {
  const reviews: ReviewItem[] = [
    {
      id: 1,
      name: 'Emily Chen',
      role: 'Residential Client',
      quote: 'Absolutely flawless service. The team arrived on time, was extremely professional, and left my apartment looking brand new. Their attention to the smallest details is what sets them apart.',
      initials: 'EC',
      rating: 5,
      location: 'YORKVILLE, TORONTO',
    },
    {
      id: 2,
      name: 'Michael Roberts',
      role: 'Office Manager',
      quote: "We've been using Toronto Sparkle for our office cleaning for six months now. They are consistently thorough, trustworthy, and incredibly easy to communicate with. Highly recommended for corporate spaces.",
      initials: 'MR',
      rating: 5,
      location: 'FINANCIAL DISTRICT, TORONTO',
    },
    {
      id: 3,
      name: 'Sarah Thompson',
      role: 'Deep Clean Client',
      quote: 'I booked a deep clean before hosting a major event, and I was blown away by the results. They managed to remove stains I thought were permanent. The premium feel is real.',
      initials: 'ST',
      rating: 5,
      location: 'ROSEDALE, TORONTO',
    },
  ];

  return (
    <section 
      className="bg-surface-container-low/40 dark:bg-surface-container/10 py-32 md:py-48 border-t border-b border-outline/40 dark:border-outline-variant/5" 
      id="reviews"
    >
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-gutter">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 mb-24">
          <div className="max-w-2xl">
            <span className="monospace-tag text-[9px] font-bold text-primary-light dark:text-tertiary-fixed-dim block mb-3">
              04 // CLIENT FEEDBACK
            </span>
            <h2 className="font-heading text-4xl md:text-6xl text-text-primary leading-[1.05] font-light tracking-tighter">
              Discerning <br />
              <span className="font-bold">Client Experiences</span>
            </h2>
          </div>
          <p className="font-body-md text-base text-text-secondary max-w-sm leading-relaxed font-light">
            We value absolute precision. Read stories from clients who have 
            partnered with us for property care.
          </p>
        </div>

        {/* Minimal Testimonial Columns separated by thin borders */}
        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-b border-outline/40 dark:border-outline-variant/5">
          {reviews.map((review, idx) => (
            <div 
              key={review.id}
              className={`p-10 md:p-12 relative flex flex-col justify-between h-[360px] md:h-[400px] hover:bg-surface-container-low/20 dark:hover:bg-surface-container/5 transition-all duration-300 ${
                idx < 2 ? 'border-b md:border-b-0 md:border-r border-outline/45 dark:border-outline-variant/5' : ''
              }`}
            >
              {/* Giant quote mark decoration */}
              <span className="absolute top-8 right-10 font-heading text-7xl text-text-muted/20 select-none pointer-events-none font-black leading-none">
                “
              </span>

              {/* Star Rating */}
              <div className="flex gap-1">
                {[...Array(review.rating)].map((_, i) => (
                  <span 
                    key={i}
                    className="material-symbols-outlined text-primary-light dark:text-tertiary-fixed-dim text-base" 
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    star
                  </span>
                ))}
              </div>

              {/* Quote text */}
              <p className="font-body-md text-sm md:text-base text-text-secondary leading-relaxed font-light italic my-6 flex-grow">
                "{review.quote}"
              </p>

              {/* Client Info */}
              <div className="flex items-center gap-4 border-t border-outline-variant/40 dark:border-outline-variant/10 pt-6">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-light/5 to-primary-light/15 dark:from-white/5 dark:to-white/10 flex items-center justify-center text-text-primary font-bold text-xs tracking-wide">
                  {review.initials}
                </div>
                <div>
                  <h4 className="font-label-md text-sm text-text-primary font-bold leading-tight">
                    {review.name}
                  </h4>
                  <span className="monospace-tag text-[8px] font-semibold text-text-muted tracking-[0.2em] block mt-1">
                    {review.location}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
