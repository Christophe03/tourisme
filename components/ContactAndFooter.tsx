'use client';

import React from 'react';
import { MessageCircle, Compass } from 'lucide-react';

interface ContactAndFooterProps {
  onOpenCustomInquiry: () => void;
}

export function ContactAndFooter({
  onOpenCustomInquiry,
}: ContactAndFooterProps) {
  return (
    <>
      {/* Contact avec WhatsApp */}
      <section
        id="contact"
        className="bg-light-primary text-light-on-primary py-12 md:py-20"
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col gap-3 md:gap-4">
            <span className="font-label text-[12px] md:text-[13px] font-medium text-light-on-primary-container uppercase tracking-wider">
              Conseil personnalisé à Bamako
            </span>
            <h2 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[44px] tracking-[-0.25px] font-medium text-light-on-primary text-balance">
              Préparons votre prochain séjour au Mali
            </h2>
            <p className="font-body text-[16px] md:text-[18px] leading-[24px] md:leading-[28px] text-light-on-primary-container max-w-xl text-pretty">
              Une question sur un circuit, une saison ou un voyage sur mesure ?
              Notre équipe basée à Bamako vous répond directement sur WhatsApp.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col items-start gap-4 bg-light-primary-container p-6 md:p-8 rounded-sm">
            <a
              href="https://wa.me/22320220000"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2.5 rounded-full bg-light-surface-container-lowest text-light-primary px-6 py-3.5 transition-colors duration-150 hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-on-primary"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="font-label text-[15px] font-semibold">
                Écrire sur WhatsApp
              </span>
            </a>

            <button
              type="button"
              onClick={onOpenCustomInquiry}
              className="w-full inline-flex items-center justify-center rounded-full border border-light-on-primary-container/50 text-light-on-primary px-5 py-2.5 text-[14px] font-medium hover:bg-light-primary/40 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-on-primary"
            >
              Demander un itinéraire sur mesure
            </button>

            <div className="flex flex-col gap-1 pt-2">
              <span className="font-body text-[14px] leading-[20px] text-light-on-primary">
                Avenue de l&apos;Indépendance, ACI 2000, Bamako
              </span>
              <span className="font-body text-[14px] leading-[20px] text-light-on-primary-container">
                Du lundi au samedi · 8h30 – 18h00 · +223 20 22 45 60
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-light-surface-container-low border-t border-light-outline-variant py-8 md:py-12">
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col md:flex-row items-center justify-between gap-4 md:gap-6 text-center md:text-left">
          <div className="flex items-center gap-2">
            <Compass
              className="w-5 h-5 text-light-primary shrink-0"
              aria-hidden="true"
            />
            <span className="font-headline text-[16px] font-semibold text-light-on-surface">
              Terres du Mali · Bamako
            </span>
          </div>
          <p className="font-body text-[14px] leading-[20px] text-light-on-surface-variant">
            © 2026 Terres du Mali Tourisme &amp; Loisirs. Tous droits réservés.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="#circuits"
              className="font-body text-[14px] text-light-on-surface-variant hover:text-light-primary transition-colors"
            >
              Circuits
            </a>
            <a
              href="#destinations"
              className="font-body text-[14px] text-light-on-surface-variant hover:text-light-primary transition-colors"
            >
              Destinations
            </a>
            <a
              href="#contact"
              className="font-body text-[14px] text-light-on-surface-variant hover:text-light-primary transition-colors"
            >
              Contact
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
