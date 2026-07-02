'use client';

import React from 'react';
import { Logo } from './Logo';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-surface dark:bg-surface-container-lowest border-t border-outline-variant/35 dark:border-outline-variant/10 w-full transition-colors duration-300">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-gutter py-24 md:py-36 flex flex-col md:flex-row justify-between gap-12">
        {/* Brand Column */}
        <div className="flex flex-col gap-6 max-w-sm">
          <a className="flex items-center gap-3 hover:opacity-85 transition-all focus:outline-none" href="#home">
            <Logo className="h-8 w-auto text-text-primary" showText={true} />
          </a>
          <p className="font-body-md text-text-secondary leading-relaxed font-light">
            Meticulous, ultra-premium cleaning services in the Greater Toronto Area. 
            Cleanliness felt through clarity, precision, and care.
          </p>
          <div className="flex gap-4 items-center">
            {/* Social Links */}
            <a 
              href="#" 
              aria-label="Instagram"
              className="w-10 h-10 rounded-full bg-surface-container-low dark:bg-surface-container/20 flex items-center justify-center text-text-secondary hover:text-primary-light transition-colors"
            >
              <span className="material-symbols-outlined text-base">photo_camera</span>
            </a>
            <a 
              href="#" 
              aria-label="Facebook"
              className="w-10 h-10 rounded-full bg-surface-container-low dark:bg-surface-container/20 flex items-center justify-center text-text-secondary hover:text-primary-light transition-colors"
            >
              <span className="material-symbols-outlined text-base">thumb_up</span>
            </a>
            <a 
              href="#" 
              aria-label="Twitter"
              className="w-10 h-10 rounded-full bg-surface-container-low dark:bg-surface-container/20 flex items-center justify-center text-text-secondary hover:text-primary-light transition-colors"
            >
              <span className="material-symbols-outlined text-base">chat</span>
            </a>
          </div>
        </div>

        {/* Links Columns */}
        <div className="grid grid-cols-2 gap-12 sm:gap-24">
          {/* Services Column */}
          <div className="flex flex-col gap-4">
            <h4 className="font-label-sm text-label-sm uppercase tracking-wider text-text-primary font-bold">
              Services
            </h4>
            <ul className="space-y-3 font-label-md text-sm">
              <li>
                <a className="text-text-secondary hover:text-primary-light transition-colors" href="#services">
                  Residential Cleaning
                </a>
              </li>
              <li>
                <a className="text-text-secondary hover:text-primary-light transition-colors" href="#services">
                  Deep Cleaning
                </a>
              </li>
              <li>
                <a className="text-text-secondary hover:text-primary-light transition-colors" href="#services">
                  Office Cleaning
                </a>
              </li>
              <li>
                <a className="text-text-secondary hover:text-primary-light transition-colors" href="#services">
                  Airbnb turnover
                </a>
              </li>
            </ul>
          </div>

          {/* Company Column */}
          <div className="flex flex-col gap-4">
            <h4 className="font-label-sm text-label-sm uppercase tracking-wider text-text-primary font-bold">
              Company
            </h4>
            <ul className="space-y-3 font-label-md text-sm">
              <li>
                <a className="text-text-secondary hover:text-primary-light transition-colors" href="#home">
                  About Us
                </a>
              </li>
              <li>
                <a className="text-text-secondary hover:text-primary-light transition-colors" href="#reviews">
                  Reviews
                </a>
              </li>
              <li>
                <a className="text-text-secondary hover:text-primary-light transition-colors" href="#faq">
                  FAQ
                </a>
              </li>
              <li>
                <a className="text-text-secondary hover:text-primary-light transition-colors font-semibold" href="#quote">
                  Book Service
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom copyright bar */}
      <div className="border-t border-outline-variant/20 dark:border-outline-variant/10 py-6 max-w-container-max mx-auto px-margin-mobile md:px-gutter flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-label-sm text-text-muted">
        <p>© {currentYear} Toronto Sparkle Cleaning Inc. All rights reserved.</p>
        <div className="flex gap-6">
          <a className="hover:text-primary-light transition-colors" href="#">Privacy Policy</a>
          <a className="hover:text-primary-light transition-colors" href="#">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};
