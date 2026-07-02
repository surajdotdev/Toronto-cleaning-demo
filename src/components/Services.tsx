'use client';

import React, { useEffect, useRef, useState } from 'react';

interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export const Services: React.FC = () => {
  const [visibleCards, setVisibleCards] = useState<Record<string, boolean>>({});
  const sectionRef = useRef<HTMLElement>(null);

  const services: ServiceItem[] = [
    {
      id: '01',
      title: 'Residential Cleaning',
      description: 'Meticulous maintenance scheduling designed to preserve the condition of luxury private apartments and townhomes.',
      icon: 'home',
    },
    {
      id: '02',
      title: 'Office Cleaning',
      description: 'High-end janitorial servicing tailored to maintain premium corporate identities and clean collaborative rooms.',
      icon: 'business',
    },
    {
      id: '03',
      title: 'Deep Sanitization',
      description: 'Comprehensive, restorative detailing focused on eliminating micro-dust particles and polishing heavy fixtures.',
      icon: 'cleaning_services',
    },
    {
      id: '04',
      title: 'Relocation Turnover',
      description: 'Pragmatic, thorough cleaning plans to facilitate move-in/move-out schedules with zero deposit friction.',
      icon: 'local_shipping',
    },
    {
      id: '05',
      title: 'Short-Term Rental Care',
      description: 'Consistently high-standard turnovers for premium Airbnb listings, complete with photographic verify reports.',
      icon: 'luggage',
    },
    {
      id: '06',
      title: 'Post-Renovation Clean',
      description: 'Specialized particulate dust capture and construction debris removal, preparing raw spaces for immediate occupancy.',
      icon: 'construction',
    },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cardId = entry.target.getAttribute('data-card-id');
            if (cardId) {
              setVisibleCards((prev) => ({ ...prev, [cardId]: true }));
            }
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    const cards = sectionRef.current?.querySelectorAll('[data-card-id]');
    cards?.forEach((card) => observer.observe(card));

    return () => {
      cards?.forEach((card) => observer.unobserve(card));
    };
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="py-32 md:py-48 max-w-container-max mx-auto px-margin-mobile md:px-gutter" 
      id="services"
    >
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 mb-24">
        <div className="max-w-2xl">
          <span className="monospace-tag text-[9px] font-bold text-primary-light dark:text-tertiary-fixed-dim block mb-3">
            01 // CAPABILITIES
          </span>
          <h2 className="font-heading text-4xl md:text-6xl text-text-primary leading-[1.05] font-light tracking-tighter">
            Architectural <br />
            <span className="font-bold">Sanitization Programs</span>
          </h2>
        </div>
        <p className="font-body-md text-base text-text-secondary max-w-sm leading-relaxed font-light">
          Bespoke service checklists tailored for high-end properties, 
          guaranteeing absolute consistency and detail.
        </p>
      </div>

      {/* Border-Grid architectural list */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-outline/40 dark:border-outline-variant/5">
        {services.map((service) => (
          <div 
            key={service.id}
            data-card-id={service.id}
            className={`border-b md:border-r border-outline/45 dark:border-outline-variant/5 p-10 md:p-12 transition-all duration-1000 ease-out transform group relative hover:bg-surface-container-low/20 dark:hover:bg-surface-container/5 ${
              service.id === '03' || service.id === '06' ? 'lg:border-r-0' : ''
            } ${
              Number(service.id) % 2 === 0 ? 'md:max-lg:border-r-0' : ''
            } ${
              visibleCards[service.id] 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-6'
            }`}
          >
            {/* Top row with details */}
            <div className="flex justify-between items-center mb-8">
              <span className="monospace-tag text-xs font-bold text-primary-light/60 dark:text-tertiary-fixed-dim/60">
                {service.id} //
              </span>
              <span className="material-symbols-outlined text-[20px] text-text-muted group-hover:text-primary-light dark:group-hover:text-white transition-colors duration-500">
                {service.icon}
              </span>
            </div>

            {/* Title */}
            <h3 className="font-heading text-lg md:text-xl text-text-primary font-bold tracking-tight mb-4 group-hover:text-primary-light dark:group-hover:text-tertiary-fixed-dim transition-colors">
              {service.title}
            </h3>

            {/* Description */}
            <p className="font-body-md text-sm md:text-base text-text-secondary leading-relaxed font-light">
              {service.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};
