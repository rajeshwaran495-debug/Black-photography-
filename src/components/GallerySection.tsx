import { useMemo } from 'react';
import { Expand } from 'lucide-react';
import { SITE_CONFIG, type GalleryFilter, type GalleryItem } from '../config/siteConfig';
import { filterGalleryItems } from '../utils/booking';
import { FadeIn } from './FadeIn';
import { SiteImage } from './SiteImage';

interface GallerySectionProps {
  activeFilter: GalleryFilter;
  onFilterChange: (filter: GalleryFilter) => void;
  onOpenLightbox: (items: GalleryItem[], index: number) => void;
}

export function GallerySection({
  activeFilter,
  onFilterChange,
  onOpenLightbox,
}: GallerySectionProps) {
  const filteredItems = useMemo(
    () => filterGalleryItems(SITE_CONFIG.gallery.items, activeFilter),
    [activeFilter],
  );

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="py-20 sm:py-28 bg-[#050505] border-t border-[#232220]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <FadeIn className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.14em] text-[#c9a86a] mb-4">
              {SITE_CONFIG.gallery.kicker}
            </p>
            <h2
              id="gallery-heading"
              className="font-serif font-normal text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.12] text-[#f5f3ee]"
            >
              {SITE_CONFIG.gallery.heading}
            </h2>
            <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-[#b3aea4]">
              {SITE_CONFIG.gallery.description}
            </p>
          </div>

          <p className="text-xs tabular-nums tracking-[0.1em] text-[#b3aea4] whitespace-nowrap">
            Showing {filteredItems.length} of {SITE_CONFIG.gallery.items.length} frames
          </p>
        </FadeIn>

        {/* Interactive Category Filter Buttons */}
        <div
          role="group"
          aria-label="Filter gallery by category"
          className="flex flex-wrap items-center gap-2 pb-8 mb-8 border-b border-[#232220]"
        >
          {SITE_CONFIG.gallery.filters.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                aria-pressed={isActive}
                onClick={() => onFilterChange(filter)}
                className={`px-4 py-2 text-xs font-medium tracking-[0.06em] transition-colors duration-200 whitespace-nowrap shrink-0 border focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#c9a86a] ${
                  isActive
                    ? 'bg-[#c9a86a] text-[#050505] border-[#c9a86a]'
                    : 'bg-transparent text-[#d7d3ca] border-[#232220] hover:border-[#c9a86a]/60 hover:text-[#f5f3ee]'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        {filteredItems.length === 0 ? (
          <div className="py-20 text-center border border-[#232220] bg-[#0b0b0a]">
            <p className="text-sm text-[#b3aea4]">
              No images found for this category. Add items in src/config/siteConfig.ts.
            </p>
          </div>
        ) : (
          <div
            data-testid="gallery-grid"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredItems.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onOpenLightbox(filteredItems, idx)}
                aria-label={`Open full-screen preview for ${item.title} (${item.category})`}
                className="group text-left bg-[#0c0c0b] border border-[#232220] hover:border-[#c9a86a]/60 transition-colors duration-200 flex flex-col overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a86a]"
              >
                <div className="relative w-full aspect-[4/3] overflow-hidden bg-[#141413]">
                  <SiteImage
                    src={item.image}
                    alt={item.alt}
                    objectPosition={item.objectPosition}
                    fallbackTitle={item.title}
                    className={`w-full h-full transition-transform duration-500 ease-out ${
                      item.imageClassName ? item.imageClassName : 'group-hover:scale-[1.04]'
                    }`}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[#050505]/0 group-hover:bg-[#050505]/30 transition-colors duration-200 flex items-center justify-center"
                  >
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 inline-flex items-center justify-center w-10 h-10 bg-[#050505]/75 border border-[#c9a86a]/70 text-[#f5f3ee]">
                      <Expand className="w-4 h-4" />
                    </span>
                  </div>
                </div>

                <div className="px-5 py-4 flex items-baseline justify-between gap-4">
                  <div className="min-w-0">
                    <h3 className="font-serif text-xl font-normal text-[#f5f3ee] truncate">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#b3aea4] flex items-center gap-2">
                      <span>{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>Placeholder</span>
                    </p>
                  </div>
                  <span className="text-[11px] tabular-nums text-[#c9a86a] shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
