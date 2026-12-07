'use client';

import React from 'react';
import { ArrowRight } from 'lucide-react';
import { DESTINATIONS, Destination } from '@/lib/mali-data';
import { MaliImage } from './MaliImage';

interface DestinationsSectionProps {
  onSelectDestination: (destination: Destination) => void;
}

export function DestinationsSection({
  onSelectDestination,
}: DestinationsSectionProps) {
  return (
    <section
      id="destinations"
      className="bg-light-surface-container-low py-12 md:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-6 md:gap-10">
        <div className="flex flex-col gap-1 md:gap-2 max-w-2xl">
          <span className="font-label text-[12px] md:text-[13px] font-medium text-light-secondary uppercase tracking-wider">
            Terres d&apos;exploration
          </span>
          <h2 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[44px] tracking-[-0.25px] font-medium text-light-on-surface text-balance">
            Destinations emblématiques du Mali
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-8 items-stretch">
          {DESTINATIONS.map((dest) => (
            <button
              key={dest.id}
              type="button"
              onClick={() => onSelectDestination(dest)}
              className={`${
                dest.colSpanDesktop === '5' ? 'lg:col-span-5' : 'lg:col-span-7'
              } group flex flex-col justify-between bg-light-surface-container-lowest border border-light-outline-variant rounded-sm overflow-hidden text-left transition-colors duration-150 hover:border-light-primary cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary`}
            >
              <div className="w-full overflow-hidden">
                <MaliImage
                  src={dest.image}
                  alt={dest.imageAlt}
                  fallbackLabel={dest.title}
                  className="w-full h-56 md:h-96 object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>
              <div className="w-full p-4 md:p-6 flex items-center justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <h3 className="font-headline text-[20px] md:text-[22px] leading-[28px] md:leading-[30px] font-semibold text-light-on-surface">
                    {dest.title}
                  </h3>
                  <p className="font-body text-[14px] leading-[20px] text-light-on-surface-variant">
                    {dest.subtitle}
                  </p>
                </div>
                <ArrowRight
                  className="w-5 h-5 text-light-primary shrink-0 transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
