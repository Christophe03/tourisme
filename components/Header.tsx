'use client';

import React, { useState, useEffect } from 'react';
import { Compass, MessageCircle, Menu, X } from 'lucide-react';

interface HeaderProps {
  onOpenBooking: () => void;
}

const NAV_LINKS = [
  { href: '#circuits', label: 'Circuits' },
  { href: '#destinations', label: 'Destinations' },
  { href: '#galerie', label: 'Galerie' },
  { href: '#blog', label: 'Carnet' },
  { href: '#contact', label: 'Contact' },
];

export function Header({ onOpenBooking }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 bg-light-surface/95 backdrop-blur-sm border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 md:h-20 flex items-center justify-between gap-3 md:gap-8">
          <a
            href="#top"
            className="flex items-center gap-2 md:gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm"
          >
            <Compass
              className="w-6 h-6 md:w-7 md:h-7 text-light-primary shrink-0"
              aria-hidden="true"
            />
            <span className="font-headline text-[20px] md:text-[22px] font-semibold leading-tight text-light-on-surface tracking-tight">
              Terres du Mali
            </span>
          </a>

          <nav
            aria-label="Navigation principale"
            className="hidden lg:flex items-center gap-8"
          >
            {NAV_LINKS.map((link, index) => (
              <a
                key={link.href}
                href={link.href}
                className={`font-label text-[15px] font-semibold leading-5 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm ${
                  index === 0
                    ? 'text-light-on-surface'
                    : 'text-light-on-surface-variant'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 md:gap-3 shrink-0">
            <a
              href="https://wa.me/22320220000"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center justify-center gap-2 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface px-4 py-2.5 transition-colors duration-150 hover:bg-light-surface-container-low whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            >
              <MessageCircle
                className="w-4 h-4 text-light-primary shrink-0"
                aria-hidden="true"
              />
              <span className="font-label text-[13px] font-medium">
                WhatsApp
              </span>
            </a>

            <button
              type="button"
              onClick={onOpenBooking}
              className="inline-flex items-center justify-center rounded-full bg-light-primary text-light-on-primary px-4 md:px-5 py-2 md:py-2.5 transition-colors duration-150 hover:bg-light-primary-container whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-light-primary"
            >
              <span className="font-label text-[13px] md:text-[15px] font-semibold">
                Réserver
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex flex-col justify-start"
          role="dialog"
          aria-modal="true"
          aria-label="Menu mobile"
        >
          <div
            className="fixed inset-0 bg-light-on-surface/50"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative z-10 bg-light-surface border-b border-light-outline-variant px-5 py-6 flex flex-col gap-5 shadow-xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Compass className="w-6 h-6 text-light-primary" aria-hidden="true" />
                <span className="font-headline text-[20px] font-semibold text-light-on-surface">
                  Terres du Mali
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Fermer le menu"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <nav className="flex flex-col divide-y divide-light-surface-container">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-3.5 font-label text-[16px] font-medium text-light-on-surface hover:text-light-primary transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex flex-col gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="w-full inline-flex items-center justify-center rounded-full bg-light-primary text-light-on-primary px-5 py-3 font-label text-[15px] font-semibold"
              >
                Réserver un circuit
              </button>
              <a
                href="https://wa.me/22320220000"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface px-5 py-3 font-label text-[15px] font-medium"
              >
                <MessageCircle
                  className="w-4 h-4 text-light-primary"
                  aria-hidden="true"
                />
                <span>Écrire sur WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
