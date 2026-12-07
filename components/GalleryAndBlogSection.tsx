'use client';

import React from 'react';
import { ArrowRight } from 'lucide-react';
import {
  GALLERY_PHOTOS,
  ARTICLES,
  GalleryPhoto,
  Article,
} from '@/lib/mali-data';
import { MaliImage } from './MaliImage';

interface GalleryAndBlogSectionProps {
  onOpenGallery: (index: number) => void;
  onSelectArticle: (article: Article) => void;
}

export function GalleryAndBlogSection({
  onOpenGallery,
  onSelectArticle,
}: GalleryAndBlogSectionProps) {
  return (
    <>
      {/* Galerie */}
      <section
        id="galerie"
        className="bg-light-surface-container-low py-12 md:py-20"
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-6 md:gap-10">
          <div className="flex items-end justify-between gap-6">
            <div className="flex flex-col gap-1 md:gap-2">
              <span className="font-label text-[12px] md:text-[13px] font-medium text-light-secondary uppercase tracking-wider">
                Instants capturés
              </span>
              <h2 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[44px] tracking-[-0.25px] font-medium text-light-on-surface">
                Galerie du Mali
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onOpenGallery(0)}
              className="inline-flex items-center gap-2 font-label text-[14px] md:text-[15px] font-semibold text-light-primary hover:text-light-primary-container transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm"
            >
              <span>Explorer la galerie</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
            {GALLERY_PHOTOS.map((photo: GalleryPhoto, index: number) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => onOpenGallery(index)}
                aria-label={`Agrandir : ${photo.title}`}
                className="group relative overflow-hidden rounded-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
              >
                <MaliImage
                  src={photo.src}
                  alt={photo.alt}
                  fallbackLabel={photo.title}
                  className="w-full h-40 md:h-72 object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-light-on-surface/75 via-light-on-surface/25 to-transparent p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-left">
                  <p className="font-label text-[12px] font-semibold text-light-on-primary">
                    {photo.title}
                  </p>
                  <p className="font-body text-[11px] text-light-on-primary/85">
                    {photo.location}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog / Carnet de route */}
      <section
        id="blog"
        className="max-w-7xl mx-auto px-4 py-12 md:px-6 md:py-20 flex flex-col gap-6 md:gap-10"
      >
        <div className="flex flex-col gap-1 md:gap-2 max-w-2xl">
          <span className="font-label text-[12px] md:text-[13px] font-medium text-light-secondary uppercase tracking-wider">
            Carnet de route
          </span>
          <h2 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[44px] tracking-[-0.25px] font-medium text-light-on-surface">
            Récits &amp; conseils de nos guides
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 items-stretch">
          {ARTICLES.map((article) => (
            <article
              key={article.id}
              onClick={() => onSelectArticle(article)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectArticle(article);
                }
              }}
              className="group flex flex-col bg-light-surface-container-lowest border border-light-outline-variant rounded-sm overflow-hidden h-full cursor-pointer transition-colors duration-150 hover:border-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            >
              <div className="overflow-hidden">
                <MaliImage
                  src={article.image}
                  alt={article.imageAlt}
                  fallbackLabel={article.title}
                  className="w-full h-44 md:h-52 object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>
              <div className="p-5 md:p-6 flex flex-col gap-2.5 md:gap-3 flex-1 justify-between">
                <div className="flex flex-col gap-2">
                  <header className="flex flex-col gap-1">
                    <span className="font-label text-[12px] font-medium text-light-secondary uppercase tracking-wider">
                      {article.category}
                    </span>
                    <h3 className="font-headline text-[20px] leading-[28px] font-semibold text-light-on-surface group-hover:text-light-primary transition-colors">
                      {article.title}
                    </h3>
                  </header>
                  <p className="font-body text-[14px] leading-[20px] text-light-on-surface-variant text-pretty">
                    {article.excerpt}
                  </p>
                </div>
                <div className="pt-2 flex items-center justify-between text-[13px] font-medium text-light-primary">
                  <span>Lire le récit</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
