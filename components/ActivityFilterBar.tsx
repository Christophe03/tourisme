'use client';

import React from 'react';
import { Compass, Ship, Mountain, Palette, Landmark } from 'lucide-react';
import { ACTIVITY_FILTERS, ActivityCategory } from '@/lib/mali-data';

interface ActivityFilterBarProps {
  activeCategory: ActivityCategory;
  onSelectCategory: (category: ActivityCategory) => void;
}

function FilterIcon({
  name,
  isActive,
}: {
  name: 'compass' | 'ship' | 'mountain' | 'palette' | 'landmark';
  isActive: boolean;
}) {
  const iconClass = `w-4 h-4 shrink-0 ${
    isActive ? 'text-light-on-primary' : 'text-light-primary'
  }`;

  switch (name) {
    case 'compass':
      return <Compass className={iconClass} aria-hidden="true" />;
    case 'ship':
      return <Ship className={iconClass} aria-hidden="true" />;
    case 'mountain':
      return <Mountain className={iconClass} aria-hidden="true" />;
    case 'palette':
      return <Palette className={iconClass} aria-hidden="true" />;
    case 'landmark':
      return <Landmark className={iconClass} aria-hidden="true" />;
  }
}

export function ActivityFilterBar({
  activeCategory,
  onSelectCategory,
}: ActivityFilterBarProps) {
  return (
    <section
      aria-label="Filtrer par activité"
      className="border-b border-light-outline-variant bg-light-surface-container-low"
    >
      <div className="max-w-7xl mx-auto px-4 py-4 md:px-6 md:py-5 flex items-center justify-between gap-4">
        <span className="hidden md:inline font-label text-[13px] font-medium text-light-on-surface-variant whitespace-nowrap">
          Vos envies :
        </span>
        <div className="flex items-center gap-2.5 md:gap-3 overflow-x-auto no-scrollbar w-full md:w-auto">
          {ACTIVITY_FILTERS.map((filter) => {
            const isActive = activeCategory === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => onSelectCategory(filter.id)}
                className={`inline-flex items-center gap-1.5 md:gap-2 rounded-full px-3.5 py-2 md:px-4 md:py-2 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                  isActive
                    ? 'bg-light-primary text-light-on-primary'
                    : 'border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container'
                }`}
              >
                <FilterIcon name={filter.iconName} isActive={isActive} />
                <span className="md:hidden font-label text-[13px] font-medium">
                  {filter.mobileLabel}
                </span>
                <span className="hidden md:inline font-label text-[13px] font-medium">
                  {filter.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
