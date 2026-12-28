import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { buildTelHref, getWrappedSlideIndex } from '../utils/booking';
import { SiteImage } from './SiteImage';

const SLIDE_INTERVAL_MS = 6500;

export function HeroSlideshow() {
  const slides = SITE_CONFIG.hero.slides;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const goToSlide = useCallback((index: number) => {
    setActiveIndex(index);
  }, []);

  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => getWrappedSlideIndex(prev, 1, slides.length));
  }, [slides.length]);

  const prevSlide = useCallback(() => {
    setActiveIndex((prev) => getWrappedSlideIndex(prev, -1, slides.length));
  }, [slides.length]);

  useEffect(() => {
    if (isPaused || slides.length <= 1) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => getWrappedSlideIndex(prev, 1, slides.length));
    }, SLIDE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [isPaused, slides.length]);

  const currentSlide = slides[activeIndex];
  const telHref = buildTelHref(SITE_CONFIG.business.phoneDisplay);

  return (
    <section
      id="top"
      aria-label="Featured photography slideshow"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative min-h-[100svh] w-full flex flex-col justify-end overflow-hidden bg-[#050505]"
    >
      {/* Background Slideshow Layers */}
      <div className="absolute inset-0">
        {slides.map((slide, index) => {
          const isActive = index === activeIndex;
          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
                isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              <SiteImage
                src={slide.image}
                alt={slide.alt}
                eager={index === 0}
                objectPosition={slide.objectPosition}
                fallbackTitle={slide.caption}
                className={`w-full h-full ${isActive ? 'hero-active-zoom' : ''}`}
              />
            </div>
          );
        })}

        {/* Measured Contrast Scrim for WCAG AA readability over all slides */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-20 bg-gradient-to-t from-[#050505] via-[#050505]/45 to-[#050505]/55"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 z-20 bg-gradient-to-r from-[#050505]/80 via-[#050505]/25 to-transparent"
        />
      </div>

      {/* Foreground Content */}
      <div className="relative z-30 max-w-7xl mx-auto w-full px-5 sm:px-8 pt-28 pb-24 sm:pb-16 flex flex-col gap-10">
        <div className="max-w-4xl">
          <p className="text-xs sm:text-[13px] tracking-[0.14em] text-[#c9a86a] mb-4">
            {currentSlide.caption}
          </p>
          <h1 className="font-serif font-normal text-[clamp(2.35rem,5.2vw,4.35rem)] leading-[1.08] tracking-[0.04em] text-[#f5f3ee]">
            {SITE_CONFIG.business.name}
          </h1>
          <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-[#e6e2da] tracking-[0.01em]">
            {SITE_CONFIG.business.tagline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#booking"
              className="inline-flex items-center justify-center px-7 py-3.5 text-sm font-semibold tracking-[0.04em] text-[#050505] bg-[#c9a86a] hover:bg-[#ddc28d] transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5f3ee] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505]"
            >
              {SITE_CONFIG.hero.primaryCta}
            </a>
            <a
              href={telHref}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium text-[#f5f3ee] border border-[#f5f3ee]/35 hover:border-[#c9a86a] hover:text-[#c9a86a] bg-[#050505]/40 backdrop-blur-xs transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a86a]"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              {SITE_CONFIG.hero.secondaryCta}
            </a>
          </div>
        </div>

        {/* Slide Controls Row */}
        <div className="flex flex-wrap items-center justify-between gap-6 pt-6 border-t border-[#f5f3ee]/15">
          <div className="flex items-center gap-5" role="group" aria-label="Slideshow controls">
            <span className="text-xs font-medium tabular-nums tracking-[0.12em] text-[#f5f3ee]">
              {String(activeIndex + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
            </span>

            <div className="flex items-center gap-2">
              {slides.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => goToSlide(idx)}
                  aria-label={`Show slide ${idx + 1}: ${slide.caption}`}
                  aria-current={idx === activeIndex ? 'true' : undefined}
                  className="py-3 group focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#c9a86a]"
                >
                  <span
                    className={`block h-[2px] transition-all duration-300 ${
                      idx === activeIndex
                        ? 'w-10 bg-[#c9a86a]'
                        : 'w-6 bg-[#f5f3ee]/30 group-hover:bg-[#f5f3ee]/60'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous slide"
              className="inline-flex items-center justify-center w-10 h-10 border border-[#f5f3ee]/25 text-[#f5f3ee] hover:border-[#c9a86a] hover:text-[#c9a86a] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#c9a86a]"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next slide"
              className="inline-flex items-center justify-center w-10 h-10 border border-[#f5f3ee]/25 text-[#f5f3ee] hover:border-[#c9a86a] hover:text-[#c9a86a] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#c9a86a]"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
