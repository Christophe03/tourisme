'use client';

import React, { useState, useMemo } from 'react';
import {
  CIRCUITS,
  GALLERY_PHOTOS,
  ActivityCategory,
  Circuit,
  Destination,
  Article,
} from '@/lib/mali-data';
import { Header } from './Header';
import { HeroSection, SearchCriteria } from './HeroSection';
import { ActivityFilterBar } from './ActivityFilterBar';
import { CircuitsSection } from './CircuitsSection';
import { DestinationsSection } from './DestinationsSection';
import { TestimonialsSection } from './TestimonialsSection';
import { GalleryAndBlogSection } from './GalleryAndBlogSection';
import { ContactAndFooter } from './ContactAndFooter';
import {
  BookingModal,
  CircuitDetailModal,
  DestinationModal,
  ArticleModal,
  GalleryLightbox,
} from './Modals';

function normalizeText(str: string): string {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export function HomeClient() {
  const [activeCategory, setActiveCategory] = useState<ActivityCategory>('all');
  const [searchCriteria, setSearchCriteria] = useState<SearchCriteria | null>(
    null
  );
  const [showAllCircuits, setShowAllCircuits] = useState(false);

  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingMode, setBookingMode] = useState<'circuit' | 'custom'>(
    'circuit'
  );
  const [bookingCircuit, setBookingCircuit] = useState<Circuit | null>(null);

  const [detailCircuit, setDetailCircuit] = useState<Circuit | null>(null);
  const [selectedDestination, setSelectedDestination] =
    useState<Destination | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [galleryIndex, setGalleryIndex] = useState<number | null>(null);

  const filteredCircuits = useMemo(() => {
    const destQuery = searchCriteria?.destination
      ? normalizeText(searchCriteria.destination.trim())
      : '';

    const matches = CIRCUITS.filter((circuit) => {
      const categoryMatch =
        activeCategory === 'all' || circuit.categories.includes(activeCategory);

      if (!categoryMatch) return false;

      if (!destQuery) return true;

      const haystack = normalizeText(
        `${circuit.title} ${circuit.region} ${circuit.description} ${circuit.keywords.join(' ')}`
      );
      return haystack.includes(destQuery);
    });

    if (
      activeCategory === 'all' &&
      !destQuery &&
      !showAllCircuits &&
      !searchCriteria?.dates?.trim() &&
      !searchCriteria?.guests?.trim()
    ) {
      return matches.filter((c) => c.featured);
    }

    return matches;
  }, [activeCategory, searchCriteria, showAllCircuits]);

  const handleSearch = (criteria: SearchCriteria) => {
    setSearchCriteria(criteria);
    setActiveCategory('all');
    if (criteria.destination.trim()) {
      setShowAllCircuits(true);
    }
  };

  const handleSelectCategory = (category: ActivityCategory) => {
    setActiveCategory(category);
    if (category !== 'all') {
      setShowAllCircuits(true);
    }
  };

  const handleToggleShowAll = () => {
    if (
      showAllCircuits ||
      activeCategory !== 'all' ||
      Boolean(searchCriteria?.destination?.trim())
    ) {
      setShowAllCircuits(false);
      setActiveCategory('all');
      setSearchCriteria(null);
    } else {
      setShowAllCircuits(true);
    }
  };

  const handleResetFilters = () => {
    setActiveCategory('all');
    setSearchCriteria(null);
    setShowAllCircuits(false);
  };

  const handleOpenBookingForCircuit = (circuit: Circuit | null) => {
    setBookingCircuit(circuit);
    setBookingMode('circuit');
    setBookingOpen(true);
  };

  const handleOpenCustomInquiry = () => {
    setBookingCircuit(null);
    setBookingMode('custom');
    setBookingOpen(true);
  };

  const handleFilterByRegion = (regionKey: string) => {
    setActiveCategory('all');
    setShowAllCircuits(true);
    setSearchCriteria({
      destination: regionKey,
      dates: '',
      guests: '',
    });
    const circuitsEl = document.getElementById('circuits');
    if (circuitsEl) {
      circuitsEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenCircuitById = (circuitId: string) => {
    const found = CIRCUITS.find((c) => c.id === circuitId);
    if (found) {
      setDetailCircuit(found);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <Header onOpenBooking={() => handleOpenBookingForCircuit(null)} />

      <main id="top" className="flex-1">
        <HeroSection onSearch={handleSearch} />

        <ActivityFilterBar
          activeCategory={activeCategory}
          onSelectCategory={handleSelectCategory}
        />

        <CircuitsSection
          circuits={filteredCircuits}
          activeCategory={activeCategory}
          searchCriteria={searchCriteria}
          showAll={showAllCircuits}
          onToggleShowAll={handleToggleShowAll}
          onResetFilters={handleResetFilters}
          onSelectCircuit={setDetailCircuit}
          onReserveCircuit={handleOpenBookingForCircuit}
        />

        <DestinationsSection onSelectDestination={setSelectedDestination} />

        <TestimonialsSection />

        <GalleryAndBlogSection
          onOpenGallery={setGalleryIndex}
          onSelectArticle={setSelectedArticle}
        />

        <ContactAndFooter onOpenCustomInquiry={handleOpenCustomInquiry} />
      </main>

      <BookingModal
        isOpen={bookingOpen}
        initialCircuit={bookingCircuit}
        initialMode={bookingMode}
        prefilledDates={searchCriteria?.dates}
        onClose={() => setBookingOpen(false)}
      />

      <CircuitDetailModal
        circuit={detailCircuit}
        onClose={() => setDetailCircuit(null)}
        onReserve={handleOpenBookingForCircuit}
      />

      <DestinationModal
        destination={selectedDestination}
        onClose={() => setSelectedDestination(null)}
        onFilterByRegion={handleFilterByRegion}
      />

      <ArticleModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
        onOpenCircuitById={handleOpenCircuitById}
      />

      <GalleryLightbox
        photos={GALLERY_PHOTOS}
        activeIndex={galleryIndex}
        onChangeIndex={setGalleryIndex}
        onClose={() => setGalleryIndex(null)}
      />
    </div>
  );
}
