'use client';

import React, { useState, useEffect } from 'react';

type ServiceType = 'residential' | 'deep' | 'office' | 'move-in' | 'airbnb' | 'post-con';
type FrequencyType = 'one-time' | 'weekly' | 'bi-weekly' | 'monthly';

interface ExtraOption {
  id: string;
  name: string;
  price: number;
  icon: string;
}

export const BookingCalculator: React.FC = () => {
  // Form states
  const [service, setService] = useState<ServiceType>('residential');
  const [sqft, setSqft] = useState<number>(1200);
  const [bedrooms, setBedrooms] = useState<number>(2);
  const [bathrooms, setBathrooms] = useState<number>(2);
  const [frequency, setFrequency] = useState<FrequencyType>('one-time');
  const [selectedExtras, setSelectedExtras] = useState<string[]>([]);
  
  // Contact details
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [date, setDate] = useState<string>('');
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  // Pricing outputs
  const [basePrice, setBasePrice] = useState<number>(0);
  const [roomsPrice, setRoomsPrice] = useState<number>(0);
  const [extrasPrice, setExtrasPrice] = useState<number>(0);
  const [discountPrice, setDiscountPrice] = useState<number>(0);
  const [totalPrice, setTotalPrice] = useState<number>(0);
  const [estimatedHours, setEstimatedHours] = useState<number>(0);

  const [animatePrice, setAnimatePrice] = useState<boolean>(false);

  const extrasList: ExtraOption[] = [
    { id: 'fridge', name: 'Inside Fridge', price: 35, icon: 'kitchen' },
    { id: 'oven', name: 'Inside Oven', price: 40, icon: 'microwave' },
    { id: 'windows', name: 'Interior Windows', price: 50, icon: 'window' },
    { id: 'baseboards', name: 'Detailed Baseboards', price: 30, icon: 'layers' },
    { id: 'eco', name: 'Eco Premium Products', price: 15, icon: 'eco' },
  ];

  // Calculate pricing in real-time
  useEffect(() => {
    let baseMultiplier = 0.05;
    let baseFlat = 120;
    
    switch (service) {
      case 'residential':
        baseFlat = 120;
        baseMultiplier = 0.05;
        break;
      case 'deep':
        baseFlat = 180;
        baseMultiplier = 0.08;
        break;
      case 'office':
        baseFlat = 150;
        baseMultiplier = 0.04;
        break;
      case 'move-in':
        baseFlat = 200;
        baseMultiplier = 0.07;
        break;
      case 'airbnb':
        baseFlat = 110;
        baseMultiplier = 0.05;
        break;
      case 'post-con':
        baseFlat = 250;
        baseMultiplier = 0.10;
        break;
    }

    const calculatedBase = baseFlat + (sqft * baseMultiplier);
    const calculatedRooms = (bedrooms * 25) + (bathrooms * 35);
    const calculatedExtras = selectedExtras.reduce((sum, extraId) => {
      const extra = extrasList.find(e => e.id === extraId);
      return sum + (extra ? extra.price : 0);
    }, 0);

    const subtotal = calculatedBase + calculatedRooms + calculatedExtras;

    let discountRate = 0;
    switch (frequency) {
      case 'weekly':
        discountRate = 0.15;
        break;
      case 'bi-weekly':
        discountRate = 0.10;
        break;
      case 'monthly':
        discountRate = 0.05;
        break;
      case 'one-time':
        discountRate = 0;
        break;
    }
    const calculatedDiscount = subtotal * discountRate;
    const calculatedTotal = subtotal - calculatedDiscount;
    const hours = Math.round(((sqft / 500) + (bedrooms * 0.5) + (bathrooms * 0.75) + (selectedExtras.length * 0.4)) * 10) / 10;

    setBasePrice(Math.round(calculatedBase));
    setRoomsPrice(calculatedRooms);
    setExtrasPrice(calculatedExtras);
    setDiscountPrice(Math.round(calculatedDiscount));
    setTotalPrice(Math.round(calculatedTotal));
    setEstimatedHours(hours);

    // Trigger bump animation
    setAnimatePrice(true);
    const t = setTimeout(() => setAnimatePrice(false), 200);
    return () => clearTimeout(t);
  }, [service, sqft, bedrooms, bathrooms, frequency, selectedExtras]);

  const toggleExtra = (id: string) => {
    if (selectedExtras.includes(id)) {
      setSelectedExtras(selectedExtras.filter(e => e !== id));
    } else {
      setSelectedExtras([...selectedExtras, id]);
    }
  };

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && email && date) {
      setIsSubmitted(true);
    }
  };

  return (
    <section 
      className="py-32 md:py-48 max-w-container-max mx-auto px-margin-mobile md:px-gutter" 
      id="quote"
    >
      {/* Section Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 mb-24">
        <div className="max-w-2xl">
          <span className="monospace-tag text-[9px] font-bold text-primary-light dark:text-tertiary-fixed-dim block mb-3">
            04 // CONFIGURATOR
          </span>
          <h2 className="font-heading text-4xl md:text-6xl text-text-primary leading-[1.05] font-light tracking-tighter">
            Bespoke <br />
            <span className="font-bold">Pricing Estimator</span>
          </h2>
        </div>
        <p className="font-body-md text-base text-text-secondary max-w-sm leading-relaxed font-light">
          Configure your service requirements below. We provide instant, transparent, 
          and itemized calculations.
        </p>
      </div>

      {isSubmitted ? (
        <div className="max-w-2xl mx-auto bg-surface dark:bg-surface-container-lowest p-10 md:p-14 rounded-3xl border border-outline/50 dark:border-outline-variant/5 text-center shadow-lg transition-all duration-500 ease-out scale-100">
          <span className="material-symbols-outlined text-[64px] text-primary-light dark:text-tertiary-fixed-dim mb-6 block">
            verified
          </span>
          <h3 className="font-heading text-2xl md:text-3xl mb-4 text-text-primary font-bold tracking-tight">
            Appointment Spec Logged
          </h3>
          <p className="font-body-md text-base text-text-secondary mb-10 max-w-lg mx-auto leading-relaxed font-light">
            Thank you, <strong className="text-text-primary font-semibold">{name}</strong>. Your estimate request for a <strong>{service.toUpperCase().replace('-', ' ')}</strong> plan on <strong>{new Date(date).toLocaleDateString()}</strong> is registered.
            A copy of this file has been dispatched to <strong className="text-text-primary font-semibold">{email}</strong>.
          </p>
          <button 
            onClick={() => {
              setIsSubmitted(false);
              setName('');
              setEmail('');
              setDate('');
            }}
            className="pill-button hover-lift text-xs font-semibold tracking-wider"
          >
            Configure Another Project
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Form: Custom Configurator Panel */}
          <div className="lg:col-span-7 bg-surface-container-low/30 dark:bg-surface-container-low/5 p-8 md:p-12 rounded-3xl border border-outline/60 dark:border-outline-variant/5 space-y-12">
            
            {/* Service Type Selection */}
            <div>
              <label className="block monospace-tag text-[9px] font-bold text-text-secondary tracking-[0.2em] mb-5">
                [01] SELECT SERVICE CATEGORY
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {(['residential', 'deep', 'office', 'move-in', 'airbnb', 'post-con'] as ServiceType[]).map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setService(type)}
                    className={`py-3.5 px-4 rounded-xl border text-xs font-semibold capitalize transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-light/50 cursor-pointer ${
                      service === type
                        ? 'border-primary-light bg-primary-fixed/25 text-primary-light dark:border-tertiary-fixed-dim dark:text-tertiary-fixed-dim dark:bg-white/5 font-bold shadow-sm'
                        : 'border-outline-variant/35 text-text-secondary dark:border-outline-variant/5 hover:bg-surface-container-low dark:hover:bg-surface-container/20'
                    }`}
                  >
                    {type.replace('-', ' ')}
                  </button>
                ))}
              </div>
            </div>

            {/* SqFt Slider */}
            <div>
              <div className="flex justify-between items-center mb-4">
                <label className="monospace-tag text-[9px] font-bold text-text-secondary tracking-[0.2em]">
                  [02] SPECIFY SURFACE AREA
                </label>
                <span className="font-heading text-base font-bold text-primary-light dark:text-tertiary-fixed-dim">
                  {sqft.toLocaleString()} SQ FT
                </span>
              </div>
              <input
                type="range"
                min="500"
                max="5000"
                step="100"
                value={sqft}
                onChange={(e) => setSqft(Number(e.target.value))}
                className="w-full h-1 bg-outline dark:bg-outline-variant/10 rounded-lg appearance-none cursor-pointer accent-primary-light dark:accent-tertiary-fixed-dim focus:outline-none"
              />
              <div className="flex justify-between text-[9px] font-semibold text-text-muted mt-2 tracking-wider monospace-tag">
                <span>500 SQ FT</span>
                <span>2,750 SQ FT</span>
                <span>5,000 SQ FT</span>
              </div>
            </div>

            {/* Counters (Bedrooms & Bathrooms) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Bedrooms */}
              <div className="flex justify-between items-center bg-surface-container-low/40 dark:bg-surface-container/10 p-5 rounded-xl border border-outline-variant/30 dark:border-outline-variant/5">
                <span className="font-label-md text-sm font-semibold text-text-primary">
                  Bedrooms
                </span>
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setBedrooms(Math.max(1, bedrooms - 1))}
                    className="w-9 h-9 rounded-full bg-surface dark:bg-surface-container-lowest flex items-center justify-center border border-outline/50 dark:border-outline-variant/15 hover:bg-surface-container dark:hover:bg-surface-container/20 transition-all focus:outline-none cursor-pointer"
                    aria-label="Decrease bedrooms"
                  >
                    <span className="material-symbols-outlined text-base font-bold text-text-primary">remove</span>
                  </button>
                  <span className="font-heading text-lg font-bold text-text-primary w-5 text-center stat-counter">
                    {bedrooms}
                  </span>
                  <button
                    type="button"
                    onClick={() => setBedrooms(Math.min(10, bedrooms + 1))}
                    className="w-9 h-9 rounded-full bg-surface dark:bg-surface-container-lowest flex items-center justify-center border border-outline/50 dark:border-outline-variant/15 hover:bg-surface-container dark:hover:bg-surface-container/20 transition-all focus:outline-none cursor-pointer"
                    aria-label="Increase bedrooms"
                  >
                    <span className="material-symbols-outlined text-base font-bold text-text-primary">add</span>
                  </button>
                </div>
              </div>

              {/* Bathrooms */}
              <div className="flex justify-between items-center bg-surface-container-low/40 dark:bg-surface-container/10 p-5 rounded-xl border border-outline-variant/30 dark:border-outline-variant/5">
                <span className="font-label-md text-sm font-semibold text-text-primary">
                  Bathrooms
                </span>
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setBathrooms(Math.max(1, bathrooms - 1))}
                    className="w-9 h-9 rounded-full bg-surface dark:bg-surface-container-lowest flex items-center justify-center border border-outline/50 dark:border-outline-variant/15 hover:bg-surface-container dark:hover:bg-surface-container/20 transition-all focus:outline-none cursor-pointer"
                    aria-label="Decrease bathrooms"
                  >
                    <span className="material-symbols-outlined text-base font-bold text-text-primary">remove</span>
                  </button>
                  <span className="font-heading text-lg font-bold text-text-primary w-5 text-center stat-counter">
                    {bathrooms}
                  </span>
                  <button
                    type="button"
                    onClick={() => setBathrooms(Math.min(10, bathrooms + 1))}
                    className="w-9 h-9 rounded-full bg-surface dark:bg-surface-container-lowest flex items-center justify-center border border-outline/50 dark:border-outline-variant/15 hover:bg-surface-container dark:hover:bg-surface-container/20 transition-all focus:outline-none cursor-pointer"
                    aria-label="Increase bathrooms"
                  >
                    <span className="material-symbols-outlined text-base font-bold text-text-primary">add</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Extras Selection */}
            <div>
              <label className="block monospace-tag text-[9px] font-bold text-text-secondary tracking-[0.2em] mb-5">
                [03] CHOOSE DETAILED EXTRA SPECIFICATIONS
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {extrasList.map((extra) => {
                  const isChecked = selectedExtras.includes(extra.id);
                  return (
                    <button
                      key={extra.id}
                      type="button"
                      onClick={() => toggleExtra(extra.id)}
                      className={`flex items-center justify-between p-4 rounded-xl border text-left transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-light/50 cursor-pointer ${
                        isChecked
                          ? 'border-primary-light bg-primary-fixed/20 dark:border-tertiary-fixed-dim dark:bg-white/5 shadow-sm'
                          : 'border-outline-variant/35 dark:border-outline-variant/5 hover:bg-surface-container-low dark:hover:bg-surface-container/20'
                      }`}
                    >
                      <div className="flex items-center gap-3.5 text-text-primary">
                        <span className={`material-symbols-outlined text-[20px] transition-colors duration-300 ${isChecked ? 'text-primary-light dark:text-tertiary-fixed-dim' : 'text-text-muted'}`}>
                          {extra.icon}
                        </span>
                        <span className="font-label-md text-xs font-medium tracking-wide">
                          {extra.name}
                        </span>
                      </div>
                      <span className={`font-heading text-xs font-bold ${isChecked ? 'text-primary-light dark:text-tertiary-fixed-dim' : 'text-text-secondary'}`}>
                        +${extra.price}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Frequency Selection */}
            <div>
              <label className="block monospace-tag text-[9px] font-bold text-text-secondary tracking-[0.2em] mb-5">
                [04] FREQUENCY INTERVAL SYSTEM
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {(['one-time', 'monthly', 'bi-weekly', 'weekly'] as FrequencyType[]).map((freq) => {
                  let discountDesc = '';
                  if (freq === 'weekly') discountDesc = '15% Off';
                  if (freq === 'bi-weekly') discountDesc = '10% Off';
                  if (freq === 'monthly') discountDesc = '5% Off';
                  if (freq === 'one-time') discountDesc = 'Flat Rate';

                  const isChecked = frequency === freq;
                  return (
                    <button
                      key={freq}
                      type="button"
                      onClick={() => setFrequency(freq)}
                      className={`flex flex-col items-center py-3.5 px-3 rounded-xl border text-center transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-light/50 cursor-pointer ${
                        isChecked
                          ? 'border-primary-light bg-primary-fixed/20 text-primary-light dark:border-tertiary-fixed-dim dark:text-tertiary-fixed-dim dark:bg-white/5 font-bold shadow-sm'
                          : 'border-outline-variant/35 text-text-secondary dark:border-outline-variant/5 dark:text-outline hover:bg-surface-container-low dark:hover:bg-surface-container/20'
                      }`}
                    >
                      <span className="font-label-md text-xs font-bold capitalize tracking-wide text-text-primary">
                        {freq.replace('-', ' ')}
                      </span>
                      <span className={`text-[9px] mt-1.5 font-bold uppercase tracking-wider ${isChecked ? 'text-primary-light dark:text-tertiary-fixed-dim' : 'text-text-muted'} monospace-tag`}>
                        {discountDesc}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Estimate Summary Panel */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
            
            {/* Live Pricing Breakdown */}
            <div className="bg-primary dark:bg-surface-container text-white p-8 md:p-10 rounded-3xl shadow-xl">
              <h3 className="font-heading text-lg mb-6 border-b border-white/10 dark:border-outline-variant/20 pb-4 tracking-tight font-bold">
                Calculation Report
              </h3>
              
              <div className="space-y-4 text-sm font-label-md font-light">
                <div className="flex justify-between">
                  <span className="text-white/70 dark:text-neutral-300">Base Service ({sqft} sq ft)</span>
                  <span className="font-semibold">${basePrice}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/70 dark:text-neutral-300">Room configuration ({bedrooms}b / {bathrooms}ba)</span>
                  <span className="font-semibold">${roomsPrice}</span>
                </div>
                {extrasPrice > 0 && (
                  <div className="flex justify-between">
                    <span className="text-white/70 dark:text-neutral-300">Optional add-ons</span>
                    <span className="font-semibold">${extrasPrice}</span>
                  </div>
                )}
                {discountPrice > 0 && (
                  <div className="flex justify-between text-tertiary-fixed-dim dark:text-tertiary-fixed-dim font-bold">
                    <span>Frequency Discount ({frequency.replace('-', ' ')})</span>
                    <span>-${discountPrice}</span>
                  </div>
                )}
                
                <div className="flex justify-between border-t border-white/10 dark:border-outline-variant/20 pt-4 text-xs font-semibold text-white/50 dark:text-neutral-400">
                  <span>Estimated Duration</span>
                  <span className="font-bold text-white dark:text-white">{estimatedHours} hrs</span>
                </div>

                <div className="flex justify-between items-baseline border-t border-white/20 dark:border-outline-variant/30 pt-6 mt-2">
                  <span className="text-base font-bold">Estimated Total</span>
                  <span 
                    className={`text-3xl md:text-4xl font-extrabold tracking-tight text-tertiary-fixed-dim dark:text-tertiary-fixed transition-transform duration-300 block ${
                      animatePrice ? 'scale-105 text-white' : 'scale-100'
                    }`}
                  >
                    ${totalPrice}
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Contact Form */}
            <div className="glass-panel p-6 md:p-8 rounded-3xl shadow-sm">
              <h3 className="font-heading text-base mb-6 font-bold tracking-tight text-text-primary">
                Request Appointment Schedule
              </h3>
              
              <form onSubmit={handleBooking} className="space-y-4">
                <div>
                  <label className="block text-[10px] font-bold text-text-secondary uppercase tracking-wider mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="John Doe"
                    className="w-full px-4 py-3 rounded-xl border border-outline-variant/40 dark:border-outline-variant/10 bg-surface-container-low dark:bg-surface-container/20 text-text-primary text-sm focus:outline-none focus:border-primary-light dark:focus:border-tertiary-fixed-dim transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-text-secondary uppercase tracking-wider mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="john@example.com"
                    className="w-full px-4 py-3 rounded-xl border border-outline-variant/40 dark:border-outline-variant/10 bg-surface-container-low dark:bg-surface-container/20 text-text-primary text-sm focus:outline-none focus:border-primary-light dark:focus:border-tertiary-fixed-dim transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-text-secondary uppercase tracking-wider mb-1.5">
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-outline-variant/40 dark:border-outline-variant/10 bg-surface-container-low dark:bg-surface-container/20 text-text-primary text-sm focus:outline-none focus:border-primary-light dark:focus:border-tertiary-fixed-dim transition-colors"
                  />
                </div>
                
                <button
                  type="submit"
                  className="pill-button w-full h-13 text-[10px] tracking-widest mt-6 font-semibold hover-lift"
                >
                  Reserve My Clean Now
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
