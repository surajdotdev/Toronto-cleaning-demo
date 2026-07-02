'use client';

import React, { useState, useEffect } from 'react';
import { Logo } from './Logo';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const isDark = document.documentElement.classList.contains('dark') || 
                     localStorage.getItem('theme') === 'dark';
      setIsDarkMode(isDark);
      if (isDark) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    }

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = ['home', 'services', 'before-after', 'reviews', 'faq', 'quote'];
      const scrollPosition = window.scrollY + 120;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleDarkMode = () => {
    const nextMode = !isDarkMode;
    setIsDarkMode(nextMode);
    if (typeof window !== 'undefined') {
      if (nextMode) {
        document.documentElement.classList.add('dark');
        localStorage.setItem('theme', 'dark');
      } else {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('theme', 'light');
      }
    }
  };

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Services' },
    { id: 'before-after', label: 'Results' },
    { id: 'reviews', label: 'Reviews' },
    { id: 'faq', label: 'FAQ' },
  ];

  return (
    <nav 
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        isScrolled 
          ? 'glass-panel py-3 shadow-md' 
          : 'bg-transparent py-5'
      }`}
      id="navbar"
    >
      <div className="flex justify-between items-center max-w-container-max mx-auto px-margin-mobile md:px-gutter">
        {/* Brand Logo */}
        <a 
          className="flex items-center gap-3 hover:opacity-90 transition-opacity focus-visible:ring-2 focus-visible:ring-primary-light/50 rounded-lg p-1 outline-none" 
          href="#home"
          onClick={() => setActiveSection('home')}
          aria-label="Toronto Sparkle Home"
        >
          <Logo className="h-8 md:h-9 w-auto text-text-primary" showText={true} />
        </a>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-9">
          {navLinks.map((link) => (
            <a 
              key={link.id}
              className={`relative font-label-md text-sm font-semibold tracking-wide py-1.5 transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-primary-light/50 rounded-md outline-none
                after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:h-[2px] after:bg-primary-light dark:after:bg-tertiary-fixed-dim after:transition-all after:duration-300
                ${
                  activeSection === link.id 
                    ? 'text-primary-light dark:text-tertiary-fixed-dim after:w-full font-bold' 
                    : 'text-text-secondary hover:text-text-primary after:w-0'
                }
              `} 
              href={`#${link.id}`}
              onClick={() => setActiveSection(link.id)}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Action Controls (Dark mode & CTA) */}
        <div className="hidden md:flex items-center gap-5">
          <button 
            onClick={toggleDarkMode}
            className="p-2.5 rounded-full hover:bg-surface-container-low dark:hover:bg-surface-container/20 text-text-secondary hover:text-text-primary transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary-light/50 cursor-pointer"
            aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
          >
            {isDarkMode ? (
              <span className="material-symbols-outlined block text-[20px] font-light">light_mode</span>
            ) : (
              <span className="material-symbols-outlined block text-[20px] font-light">dark_mode</span>
            )}
          </button>

          <a 
            className="pill-button text-center font-label-md text-label-md h-11 px-6 text-sm flex items-center justify-center hover-lift" 
            href="#quote"
            onClick={() => setActiveSection('quote')}
          >
            Book Now
          </a>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 md:hidden">
          <button 
            onClick={toggleDarkMode}
            className="p-2 rounded-full text-text-secondary hover:text-text-primary outline-none focus-visible:ring-2 focus-visible:ring-primary-light/50"
            aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
          >
            {isDarkMode ? (
              <span className="material-symbols-outlined block text-[20px]">light_mode</span>
            ) : (
              <span className="material-symbols-outlined block text-[20px]">dark_mode</span>
            )}
          </button>

          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
            className="text-text-primary p-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-light/50 rounded-lg" 
            id="mobile-menu-btn"
          >
            <span className="material-symbols-outlined text-[28px] block">
              {isMobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer menu */}
      <div 
        className={`md:hidden absolute top-full left-0 w-full bg-surface dark:bg-surface-container-lowest border-b border-outline-variant/20 shadow-lg flex flex-col py-6 transition-all duration-300 ease-in-out ${
          isMobileMenuOpen 
            ? 'opacity-100 translate-y-0 visible' 
            : 'opacity-0 -translate-y-4 invisible'
        }`} 
        id="mobile-menu"
      >
        <div className="flex flex-col px-margin-mobile gap-3">
          {navLinks.map((link) => (
            <a 
              key={link.id}
              className={`font-label-md text-base py-2.5 px-4 rounded-xl transition-all duration-200 ${
                activeSection === link.id 
                  ? 'text-primary-light dark:text-tertiary-fixed-dim bg-primary-light/5 dark:bg-white/5 font-bold' 
                  : 'text-text-secondary hover:bg-surface-container-low dark:hover:bg-surface-container/10'
              }`} 
              href={`#${link.id}`}
              onClick={() => {
                setActiveSection(link.id);
                setIsMobileMenuOpen(false);
              }}
            >
              {link.label}
            </a>
          ))}
          <a 
            className="pill-button text-center font-label-md text-label-md h-12 w-full mt-4 flex items-center justify-center" 
            href="#quote"
            onClick={() => {
              setActiveSection('quote');
              setIsMobileMenuOpen(false);
            }}
          >
            Book Now
          </a>
        </div>
      </div>
    </nav>
  );
};
