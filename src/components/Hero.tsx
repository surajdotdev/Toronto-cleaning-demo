'use client';

import React, { useEffect, useState } from 'react';

export const Hero: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <header 
      className="relative min-h-screen flex items-center pt-32 pb-24 overflow-hidden bg-primary transition-colors duration-500" 
      id="home"
    >
      {/* Background with Dark Cinematic Overlay */}
      <div className="absolute inset-0 z-0 select-none pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/75 to-transparent z-10"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-primary/45 z-10"></div>
        
        <div 
          className="w-full h-full bg-cover bg-center object-cover opacity-35" 
          style={{ 
            backgroundImage: "url('/hero_lifestyle.jpg')",
            animation: "pan-slow 35s cubic-bezier(0.25, 0.46, 0.45, 0.94) infinite alternate"
          }}
        ></div>
        
        {/* Subtle decorative spotlight glow */}
        <div className="absolute left-1/4 top-1/3 spotlight-glow z-15 opacity-40"></div>
      </div>

      <div className="relative z-20 max-w-container-max mx-auto px-margin-mobile md:px-gutter w-full">
        {/* Asymmetric Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Text Block (7 cols) */}
          <div 
            className={`lg:col-span-7 transition-all duration-1000 transform ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            {/* Minimal Luxury Badge */}
            <div className="inline-flex items-center gap-2 mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-primary-light animate-pulse"></span>
              <span className="monospace-tag text-[9px] font-bold text-white/70 tracking-[0.3em]">
                ESTABLISHED IN TORONTO // EST. 2026
              </span>
            </div>

            {/* Editorial Luxury Headline */}
            <h1 className="font-heading text-5xl sm:text-6xl md:text-8xl text-white mb-8 leading-[0.95] font-light tracking-tighter">
              Bespoke <br />
              <span className="font-bold text-primary-light dark:text-tertiary-fixed-dim">Sanitization</span> <br />
              for Modern Living
            </h1>

            {/* Premium, High-Readability Description */}
            <p className="font-body-lg text-base md:text-lg text-neutral-300 mb-12 max-w-xl leading-[1.8] font-light">
              We design clean environments for discerning homes and workspaces. 
              Meticulous care, eco-friendly formulas, and background-checked technicians 
              delivering uncompromising results.
            </p>

            {/* Minimal CTA Layout */}
            <div className="flex flex-col sm:flex-row gap-5">
              <a 
                className="pill-button bg-white text-primary hover:bg-neutral-100 text-xs font-semibold tracking-wider" 
                href="#quote"
              >
                Inquire Schedule
              </a>
              <a 
                className="pill-button-secondary border-white/20 text-white hover:border-white hover:bg-white/5 text-xs font-semibold tracking-wider" 
                href="#services"
              >
                Our Offerings
              </a>
            </div>
          </div>

          {/* Right Floating Project Frame (5 cols) */}
          <div 
            className={`hidden lg:flex lg:col-span-5 flex-col items-end transition-all duration-1000 delay-300 transform ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
            }`}
          >
            {/* Gallery framed block */}
            <div className="w-[360px] p-3 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-md shadow-2xl">
              <div 
                className="w-full h-[240px] bg-cover bg-center rounded-xl grayscale-[40%] hover:grayscale-0 transition-all duration-1000"
                style={{ backgroundImage: "url('/hero_lifestyle.jpg')" }}
              ></div>
              <div className="mt-4 px-1 flex justify-between items-center text-white/50">
                <span className="monospace-tag text-[8px] tracking-[0.2em] font-semibold">
                  PROJECT SPEC // ROSEDALE
                </span>
                <span className="monospace-tag text-[8px] tracking-[0.2em] font-semibold">
                  43.6532° N, 79.3832° W
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Minimal Watch Spec style Trust Badges at Bottom */}
        <div className={`mt-24 pt-8 border-t border-white/10 flex flex-wrap gap-x-8 gap-y-4 justify-between text-white/60 text-xs font-medium tracking-wider uppercase monospace-tag transition-all duration-1000 delay-500 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}>
          <div>VERIFIED RATING // 4.9 STARS</div>
          <div className="hidden sm:block text-white/20">|</div>
          <div>COMPREHENSIVE LIABILITY // $5M INSURANCE</div>
          <div className="hidden sm:block text-white/20">|</div>
          <div>SAFE SANITIZATION // ECO NON-TOXIC</div>
          <div className="hidden sm:block text-white/20">|</div>
          <div>GUARANTEED TRUST // VETTED TEAM</div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes pan-slow {
          0% { transform: scale(1.01) translate(0px, 0px); }
          100% { transform: scale(1.05) translate(-8px, -4px); }
        }
      `}</style>
    </header>
  );
};
