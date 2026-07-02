'use client';

import React, { useState, useRef, useEffect } from 'react';

export const BeforeAfterSlider: React.FC = () => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (!isDragging) return;
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('touchmove', handleTouchMove);
      window.addEventListener('touchend', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, [isDragging]);

  return (
    <section className="py-32 md:py-48 bg-surface-container-low/40 dark:bg-surface-container/5" id="before-after">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-gutter">
        {/* Section Header */}
        <div className="text-center mb-20 max-w-3xl mx-auto">
          <span className="monospace-tag text-[9px] font-bold text-primary-light dark:text-tertiary-fixed-dim block mb-3">
            03 // CASE STUDY
          </span>
          <h2 className="font-heading text-3xl md:text-5xl text-text-primary mb-6 leading-tight font-extrabold tracking-tight">
            Before & After Comparison
          </h2>
          <p className="font-body-lg text-base md:text-lg text-text-secondary max-w-2xl mx-auto leading-relaxed font-light">
            Slide the handle to compare our detailed work. We restore spaces to their absolute pristine state, 
            polishing every corner.
          </p>
        </div>

        {/* Gallery Framed Comparison Slider */}
        <div className="max-w-4xl mx-auto bg-surface dark:bg-surface-container-low/10 p-4 sm:p-6 md:p-8 rounded-3xl border border-outline/70 dark:border-outline-variant/5 shadow-2xl">
          {/* Metadata Top Bar */}
          <div className="flex justify-between items-center text-[10px] text-text-muted tracking-[0.2em] monospace-tag font-bold mb-4 sm:mb-6 px-1">
            <span>SERVICE RESULT // CASE 104e0ccc</span>
            <span>43.6532° N, 79.3832° W</span>
          </div>

          <div 
            ref={containerRef}
            className="relative h-[280px] sm:h-[480px] md:h-[520px] w-full rounded-2xl overflow-hidden select-none cursor-ew-resize border border-outline-variant/10 dark:border-outline-variant/5"
            onMouseDown={(e) => {
              e.preventDefault();
              setIsDragging(true);
              handleMove(e.clientX);
            }}
            onTouchStart={(e) => {
              setIsDragging(true);
              handleMove(e.touches[0].clientX);
            }}
          >
            {/* After Image */}
            <div 
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: "url('/after_clean.jpg')" }}
            >
              <span className="absolute bottom-4 right-4 bg-primary/80 dark:bg-surface-container/80 text-white font-label-sm text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-lg backdrop-blur-md">
                After
              </span>
            </div>

            {/* Before Image */}
            <div 
              className="absolute inset-y-0 left-0 overflow-hidden bg-cover bg-center border-r border-white/20"
              style={{ 
                width: `${sliderPosition}%`, 
                backgroundImage: "url('/before_clean.jpg')",
                backgroundSize: '896px 520px',
                backgroundPosition: 'left center'
              }}
            >
              <div className="absolute bottom-4 left-4 w-24">
                <span className="bg-black/70 text-white font-label-sm text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-lg backdrop-blur-md">
                  Before
                </span>
              </div>
            </div>

            {/* Custom Minimal Glass Divider Handle */}
            <div 
              className="absolute inset-y-0 w-0.5 bg-white/70 cursor-ew-resize z-20 flex items-center justify-center"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="w-10 h-10 rounded-full bg-white/30 text-white border border-white/40 shadow-xl flex items-center justify-center backdrop-blur-md select-none hover:scale-105 active:scale-95 transition-all duration-300">
                <span className="material-symbols-outlined text-[18px] font-light select-none">
                  unfold_more
                </span>
              </div>
            </div>
          </div>
          
          <div className="text-center mt-6 text-[10px] text-text-muted font-semibold tracking-widest uppercase monospace-tag">
            ← Drag divider to swipe →
          </div>
        </div>
      </div>
    </section>
  );
};
