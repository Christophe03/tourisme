'use client';

import React from 'react';
import { ArrowRight, RotateCcw } from 'lucide-react';
import { Circuit, ActivityCategory, ACTIVITY_FILTERS } from '@/lib/mali-data';
import { MaliImage } from './MaliImage';
import { SearchCriteria } from './HeroSection';

interface CircuitsSectionProps {
  circuits: Circuit[];
  activeCategory: ActivityCategory;
  searchCriteria: SearchCriteria | null;
  showAll: boolean;
  onToggleShowAll: () => void;
  onResetFilters: () => void;
  onSelectCircuit: (circuit: Circuit) => void;
  onReserveCircuit: (circuit: Circuit) => void;
}

export function CircuitsSection({
  circuits,
  activeCategory,
  searchCriteria,
  showAll,
  onToggleShowAll,
  onResetFilters,
  onSelectCircuit,
  onReserveCircuit,
}: CircuitsSectionProps) {
  const hasSearch = Boolean(
    searchCriteria &&
      (searchCriteria.destination.trim() ||
        searchCriteria.dates.trim() ||
        searchCriteria.guests.trim())
  );

  const activeCategoryLabel =
    ACTIVITY_FILTERS.find((f) => f.id === activeCategory)?.label ??
    'Tous les circuits';

  return (
    <section
      id="circuits"
      className="max-w-7xl mx-auto px-4 py-12 md:px-6 md:py-20 flex flex-col gap-6 md:gap-10"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-6">
        <div className="flex flex-col gap-1 md:gap-2 max-w-2xl">
          <span className="font-label text-[12px] md:text-[13px] font-medium text-light-secondary uppercase tracking-wider">
            Sélection du moment
          </span>
          <h2 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[44px] tracking-[-0.25px] font-medium text-light-on-surface text-balance">
            Nos circuits accompagnés
          </h2>
        </div>

        <button
          type="button"
          onClick={onToggleShowAll}
          className="self-start md:self-auto inline-flex items-center gap-2 font-label text-[15px] font-semibold text-light-primary hover:text-light-primary-container transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm"
        >
          <span>
            {showAll || activeCategory !== 'all' || hasSearch
              ? 'Afficher la sélection phare'
              : 'Voir tous les circuits'}
          </span>
          <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
        </button>
      </div>

      {(hasSearch || activeCategory !== 'all') && (
        <div className="flex flex-wrap items-center justify-between gap-3 bg-light-surface-container-low border border-light-outline-variant rounded-sm px-4 py-3">
          <div className="flex flex-wrap items-center gap-2 text-[14px] text-light-on-surface-variant">
            <span className="font-medium text-light-on-surface">
              {circuits.length} circuit{circuits.length > 1 ? 's' : ''} trouvé
              {circuits.length > 1 ? 's' : ''}
            </span>
            {activeCategory !== 'all' && (
              <>
                <span aria-hidden="true">·</span>
                <span>Thème : {activeCategoryLabel}</span>
              </>
            )}
            {searchCriteria?.destination.trim() && (
              <>
                <span aria-hidden="true">·</span>
                <span>Destination : « {searchCriteria.destination.trim()} »</span>
              </>
            )}
            {searchCriteria?.dates.trim() && (
              <>
                <span aria-hidden="true">·</span>
                <span>Dates : {searchCriteria.dates.trim()}</span>
              </>
            )}
            {searchCriteria?.guests.trim() && (
              <>
                <span aria-hidden="true">·</span>
                <span>Voyageurs : {searchCriteria.guests.trim()}</span>
              </>
            )}
          </div>
          <button
            type="button"
            onClick={onResetFilters}
            className="inline-flex items-center gap-1.5 font-label text-[13px] font-medium text-light-primary hover:text-light-primary-container cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Réinitialiser</span>
          </button>
        </div>
      )}

      {circuits.length === 0 ? (
        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-8 md:p-12 text-center flex flex-col items-center gap-4">
          <p className="font-headline text-[22px] text-light-on-surface">
            Aucun circuit ne correspond exactement à votre recherche
          </p>
          <p className="font-body text-[15px] text-light-on-surface-variant max-w-lg">
            Essayez un autre mot-clé (Djenné, Bandiagara, Ségou, Tombouctou,
            Siby) ou explorez l’ensemble de nos départs accompagnés depuis
            Bamako.
          </p>
          <button
            type="button"
            onClick={onResetFilters}
            className="inline-flex items-center justify-center rounded-full bg-light-primary text-light-on-primary px-5 py-2.5 font-label text-[15px] font-semibold hover:bg-light-primary-container transition-colors cursor-pointer"
          >
            Voir tous les circuits
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 items-stretch">
          {circuits.map((circuit) => (
            <article
              key={circuit.id}
              className="group flex flex-col justify-between bg-light-surface-container-lowest border border-light-outline-variant rounded-sm overflow-hidden h-full transition-colors duration-150 hover:border-light-primary"
            >
              <div
                role="button"
                tabIndex={0}
                onClick={() => onSelectCircuit(circuit)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectCircuit(circuit);
                  }
                }}
                className="cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-light-primary"
              >
                <div className="overflow-hidden">
                  <MaliImage
                    src={circuit.image}
                    alt={circuit.imageAlt}
                    fallbackLabel={circuit.title}
                    className="w-full h-52 md:h-60 object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="p-5 md:p-6 flex flex-col gap-2 md:gap-2.5">
                  <header className="flex flex-col gap-1">
                    <span className="font-label text-[13px] font-medium text-light-on-surface-variant">
                      {circuit.meta}
                    </span>
                    <h3 className="font-headline text-[20px] leading-[28px] font-semibold text-light-on-surface group-hover:text-light-primary transition-colors">
                      {circuit.title}
                    </h3>
                  </header>
                  <p className="font-body text-[14px] leading-[20px] text-light-on-surface-variant text-pretty">
                    {circuit.description}
                  </p>
                </div>
              </div>

              <footer className="px-5 pb-5 pt-3 md:px-6 md:pb-6 md:pt-4 border-t border-light-surface-container flex items-center justify-between gap-4">
                <div className="flex flex-col">
                  <span className="font-label text-[12px] font-medium text-light-on-surface-variant">
                    À partir de
                  </span>
                  <span className="font-title text-[18px] md:text-[20px] leading-[28px] font-semibold text-light-on-surface tabular-nums">
                    {circuit.priceFormatted}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onReserveCircuit(circuit)}
                  className="inline-flex items-center justify-center rounded-full bg-light-primary text-light-on-primary px-5 py-2.5 transition-colors duration-150 hover:bg-light-primary-container cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-light-primary"
                >
                  <span className="font-label text-[15px] font-semibold">
                    Réserver
                  </span>
                </button>
              </footer>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
