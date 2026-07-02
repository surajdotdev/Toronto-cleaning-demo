'use client';

import React, { useState } from 'react';

interface FAQItem {
  question: string;
  answer: string;
}

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs: FAQItem[] = [
    {
      question: 'Do I need to provide cleaning supplies?',
      answer: 'No, our team arrives fully equipped with all necessary premium, eco-friendly cleaning supplies and professional-grade equipment to complete the job to our high standards.',
    },
    {
      question: 'Are your cleaners background-checked and insured?',
      answer: 'Absolutely. Every member of the Toronto Sparkle team undergoes a rigorous background check, and our company is fully bonded and insured for your complete peace of mind.',
    },
    {
      question: 'What is the difference between a regular and deep clean?',
      answer: 'A regular clean covers general upkeep (dusting, vacuuming, mopping, bathroom and kitchen surfaces). A deep clean includes detailed work like baseboards, interior windows, inside appliances, and hard-to-reach areas.',
    },
    {
      question: 'How do I get an exact quote for my space?',
      answer: 'You can click the "Get Free Quote" button and fill out our brief form with your property details. We will respond within 24 hours with a transparent, customized estimate with no hidden fees.',
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section 
      className="py-24 md:py-36 max-w-3xl mx-auto px-margin-mobile md:px-gutter" 
      id="faq"
    >
      {/* Header */}
      <div className="text-center mb-16 px-4">
        <span className="monospace-tag text-[9px] font-bold text-primary-light dark:text-tertiary-fixed-dim block mb-3">
          05 // FAQ
        </span>
        <h2 className="font-heading text-3xl md:text-5xl text-text-primary mb-4 tracking-tight font-bold">
          Common Questions
        </h2>
        <p className="font-body-lg text-text-secondary max-w-lg mx-auto leading-relaxed font-light">
          Everything you need to know about our services and process.
        </p>
      </div>

      {/* Accordion List */}
      <div className="space-y-4 px-4">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;
          const panelId = `faq-panel-${index}`;
          const headerId = `faq-header-${index}`;

          return (
            <div 
              key={index}
              className="bg-surface dark:bg-surface-container-lowest/10 border border-outline-variant/40 dark:border-outline-variant/5 rounded-2xl overflow-hidden shadow-sm transition-all duration-300"
            >
              {/* Question summary */}
              <button
                id={headerId}
                onClick={() => toggleFAQ(index)}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className="w-full flex justify-between items-center font-label-md text-base md:text-lg p-6 cursor-pointer text-text-primary text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-light/50 outline-none rounded-xl"
              >
                <span className="font-semibold pr-6 leading-tight">{faq.question}</span>
                <span 
                  className={`material-symbols-outlined text-[24px] text-text-muted transition-all duration-500 ease-out transform ${
                    isOpen ? 'rotate-180 text-primary-light dark:text-tertiary-fixed-dim' : 'text-text-muted/70'
                  }`}
                >
                  expand_more
                </span>
              </button>

              {/* Answer Content Panel */}
              <div 
                id={panelId}
                role="region"
                aria-labelledby={headerId}
                className={`transition-all duration-500 ease-out overflow-hidden ${
                  isOpen ? 'max-h-56 opacity-100 border-t border-outline-variant/10' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="p-6 font-body-md text-sm md:text-base text-text-secondary leading-relaxed font-light">
                  {faq.answer}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
