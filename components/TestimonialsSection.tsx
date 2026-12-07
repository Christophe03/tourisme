import React from 'react';
import { Quote } from 'lucide-react';
import { TESTIMONIALS } from '@/lib/mali-data';

export function TestimonialsSection() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-12 md:px-6 md:py-20 flex flex-col gap-6 md:gap-10">
      <div className="flex flex-col gap-1 md:gap-2 max-w-2xl">
        <span className="font-label text-[12px] md:text-[13px] font-medium text-light-secondary uppercase tracking-wider">
          Paroles de voyageurs
        </span>
        <h2 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[44px] tracking-[-0.25px] font-medium text-light-on-surface text-balance">
          Ils ont voyagé avec Terres du Mali
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
        {TESTIMONIALS.map((item) => (
          <blockquote
            key={item.id}
            className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-6 md:p-8 flex flex-col justify-between gap-4 md:gap-6"
          >
            <p className="font-body text-[16px] md:text-[18px] leading-[24px] md:leading-[28px] text-light-on-surface text-pretty">
              {item.quote}
            </p>
            <footer className="flex items-center justify-between border-t border-light-surface-container pt-3 md:pt-4 gap-4">
              <div className="flex flex-col">
                <cite className="font-title text-[16px] leading-[24px] font-semibold not-italic text-light-on-surface">
                  {item.author}
                </cite>
                <span className="font-body text-[14px] leading-[20px] text-light-on-surface-variant">
                  {item.context}
                </span>
              </div>
              <Quote
                className="w-5 h-5 text-light-secondary shrink-0"
                aria-hidden="true"
              />
            </footer>
          </blockquote>
        ))}
      </div>
    </section>
  );
}
