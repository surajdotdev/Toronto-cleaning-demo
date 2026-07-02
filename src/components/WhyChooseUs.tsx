'use client';

import React, { useEffect, useRef, useState } from 'react';

interface FeatureItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  bullets: string[];
}

export const WhyChooseUs: React.FC = () => {
  const [visibleItems, setVisibleItems] = useState<Record<string, boolean>>({});
  const sectionRef = useRef<HTMLElement>(null);

  const features: FeatureItem[] = [
    {
      id: '01',
      title: 'Meticulous Detailing Systems',
      subtitle: 'VERIFIABLE STANDARDS',
      description: 'We do not rush. Every cleaning technician follows a structured micro-checklist focusing on high-contact fixtures, baseboards, and glass surfaces to ensure a high-fidelity polish.',
      bullets: [
        'Multi-point inspection double-checks',
        'Specific material preservation training',
        'Owner-backed quality validation'
      ]
    },
    {
      id: '02',
      title: 'Vetted & Bonded Staffing',
      subtitle: 'CONFIDENTIALITY & TRUST',
      description: 'All cleaning professionals are carefully screened, background-checked, and highly compensated to guarantee reliable, long-term service and complete peace of mind.',
      bullets: [
        '$5M comprehensive insurance coverage',
        'Strict staff background checks',
        'Consistently assigned recurring teams'
      ]
    },
    {
      id: '03',
      title: 'Premium Eco-Formulas',
      subtitle: 'HEALTH & SUSTAINABILITY',
      description: 'We sanitize with biodegradable, non-toxic eco-formulas. Enjoy a healthy, sparkling clean that protects your family, pets, and the environment.',
      bullets: [
        'Certified non-toxic eco solutions',
        'Pesticide-free, zero harsh solvents',
        'Air-purification sanitization focus'
      ]
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const itemId = entry.target.getAttribute('data-item-id');
            if (itemId) {
              setVisibleItems((prev) => ({ ...prev, [itemId]: true }));
            }
          }
        });
      },
      { threshold: 0.15 }
    );

    const items = sectionRef.current?.querySelectorAll('[data-item-id]');
    items?.forEach((item) => observer.observe(item));

    return () => {
      items?.forEach((item) => observer.unobserve(item));
    };
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="py-32 md:py-48 max-w-container-max mx-auto px-margin-mobile md:px-gutter overflow-hidden" 
      id="why-choose-us"
    >
      {/* Section Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 mb-28">
        <div className="max-w-2xl">
          <span className="monospace-tag text-[9px] font-bold text-primary-light dark:text-tertiary-fixed-dim block mb-3">
            02 // STANDARDS
          </span>
          <h2 className="font-heading text-4xl md:text-6xl text-text-primary leading-[1.05] font-light tracking-tighter">
            Uncompromising <br />
            <span className="font-bold">Quality Framework</span>
          </h2>
        </div>
        <p className="font-body-md text-base text-text-secondary max-w-sm leading-relaxed font-light">
          We treat cleaning as an architectural preservation service, protecting 
          and maintaining your property investment.
        </p>
      </div>

      {/* Structural Checklist Grid */}
      <div className="space-y-12 border-t border-outline/40 dark:border-outline-variant/5">
        {features.map((feature) => {
          const isVisible = visibleItems[feature.id];

          return (
            <div 
              key={feature.id}
              data-item-id={feature.id}
              className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 py-12 border-b border-outline/35 dark:border-outline-variant/5 transition-all duration-1000 ease-out transform ${
                isVisible 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-6'
              }`}
            >
              {/* Left Column: Number and Category (4 cols) */}
              <div className="lg:col-span-4 flex items-start gap-4">
                <span className="font-heading text-4xl md:text-5xl font-light text-primary-light dark:text-tertiary-fixed-dim tracking-tight">
                  {feature.id} /
                </span>
                <div>
                  <span className="monospace-tag text-[9px] font-bold text-text-muted tracking-[0.2em] block mt-1.5">
                    {feature.subtitle}
                  </span>
                </div>
              </div>

              {/* Middle Column: Core description (5 cols) */}
              <div className="lg:col-span-5">
                <h3 className="font-heading text-xl md:text-2xl text-text-primary font-bold tracking-tight mb-4">
                  {feature.title}
                </h3>
                <p className="font-body-md text-sm md:text-base text-text-secondary leading-relaxed font-light">
                  {feature.description}
                </p>
              </div>

              {/* Right Column: Key Details (3 cols) */}
              <div className="lg:col-span-3">
                <ul className="space-y-3 font-label-md text-xs text-text-primary">
                  {feature.bullets.map((bullet, idx) => (
                    <li key={idx} className="flex items-center gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary-light dark:bg-tertiary-fixed-dim"></span>
                      <span className="font-semibold tracking-wide">{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
