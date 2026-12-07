'use client';

import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { HERO_IMAGE } from '@/lib/mali-data';
import { MaliImage } from './MaliImage';

export interface SearchCriteria {
  destination: string;
  dates: string;
  guests: string;
}

interface HeroSectionProps {
  onSearch: (criteria: SearchCriteria) => void;
}

export function HeroSection({ onSearch }: HeroSectionProps) {
  const [destination, setDestination] = useState('');
  const [dates, setDates] = useState('');
  const [guests, setGuests] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch({ destination, dates, guests });
    const circuitsEl = document.getElementById('circuits');
    if (circuitsEl) {
      circuitsEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-[540px] md:min-h-[620px] flex items-end md:items-center justify-center overflow-hidden">
      <MaliImage
        src={HERO_IMAGE}
        alt="Grande Mosquée de Djenné et architecture soudano-sahélienne au Mali au coucher du soleil"
        fallbackLabel="Grande Mosquée de Djenné au coucher du soleil"
        priority
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-light-on-surface/50 via-light-on-surface/55 to-light-on-surface/80 md:from-light-on-surface/60 md:via-light-on-surface/55 md:to-light-on-surface/75" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 py-8 md:px-6 md:py-20 w-full flex flex-col items-start md:items-center text-left md:text-center gap-5 md:gap-8">
        <div className="flex flex-col items-start md:items-center gap-2 md:gap-4 max-w-3xl">
          <span className="font-label text-[12px] md:text-[13px] font-medium text-light-on-primary uppercase tracking-widest">
            Bamako · Djenné · Pays Dogon
          </span>
          <h1 className="font-headline text-[32px] leading-[38px] tracking-[-0.25px] md:text-[56px] md:leading-[64px] md:tracking-[-0.75px] font-medium text-light-on-primary text-balance">
            Le Mali, vécu au plus près des terres
          </h1>
          <p className="hidden md:block font-body text-[18px] leading-[28px] text-light-on-primary max-w-2xl text-pretty">
            Circuits accompagnés en petit groupe, croisières sur le fleuve Niger
            et séjours sur mesure au départ de Bamako.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          role="search"
          aria-label="Rechercher un circuit au Mali"
          className="w-full max-w-4xl bg-light-surface-container-lowest border border-light-outline-variant rounded-xl md:rounded-full p-4 md:p-2 md:pl-7 flex flex-col md:grid md:grid-cols-4 gap-3 items-stretch md:items-center shadow-lg md:shadow-xl text-left"
        >
          <div className="flex flex-col border-b md:border-b-0 md:border-r border-light-outline-variant pb-2 md:pb-0 md:pr-4">
            <label
              htmlFor="hero-dest"
              className="font-label text-[12px] font-medium text-light-on-surface-variant"
            >
              Destination
            </label>
            <input
              id="hero-dest"
              type="text"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              placeholder="Djenné, Bandiagara, Siby..."
              className="border-0 bg-transparent p-0 font-body text-[16px] leading-6 text-light-on-surface placeholder:text-light-on-surface-variant/80 focus:outline-none focus:ring-0"
            />
          </div>

          <div className="grid grid-cols-2 md:contents gap-3 border-b md:border-b-0 border-light-outline-variant pb-2 md:pb-0">
            <div className="flex flex-col md:border-r border-light-outline-variant md:pr-4">
              <label
                htmlFor="hero-dates"
                className="font-label text-[12px] font-medium text-light-on-surface-variant"
              >
                Dates
              </label>
              <input
                id="hero-dates"
                type="text"
                value={dates}
                onChange={(e) => setDates(e.target.value)}
                placeholder="14 – 20 novembre"
                className="border-0 bg-transparent p-0 font-body text-[14px] md:text-[16px] leading-6 text-light-on-surface placeholder:text-light-on-surface-variant/80 focus:outline-none focus:ring-0"
              />
            </div>

            <div className="flex flex-col md:pr-2">
              <label
                htmlFor="hero-guests"
                className="font-label text-[12px] font-medium text-light-on-surface-variant"
              >
                Voyageurs
              </label>
              <input
                id="hero-guests"
                type="text"
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                placeholder="2 adultes"
                className="border-0 bg-transparent p-0 font-body text-[14px] md:text-[16px] leading-6 text-light-on-surface placeholder:text-light-on-surface-variant/80 focus:outline-none focus:ring-0"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-light-primary text-light-on-primary px-5 md:px-6 py-3 md:py-3.5 transition-colors duration-150 hover:bg-light-primary-container cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-light-primary"
          >
            <Search className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="font-label text-[15px] font-semibold">
              Rechercher
            </span>
          </button>
        </form>
      </div>
    </section>
  );
}
