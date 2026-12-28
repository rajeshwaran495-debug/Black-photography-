import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryItem } from '../config/siteConfig';
import { SiteImage } from './SiteImage';

interface LightboxModalProps {
  items: GalleryItem[];
  currentIndex: number | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function LightboxModal({
  items,
  currentIndex,
  onClose,
  onPrev,
  onNext,
}: LightboxModalProps) {
  const isOpen = currentIndex !== null && items[currentIndex] !== undefined;
  const activeItem = isOpen ? items[currentIndex] : null;

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight' && items.length > 1) {
        onNext();
      } else if (event.key === 'ArrowLeft' && items.length > 1) {
        onPrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, items.length, onClose, onNext, onPrev]);

  if (!isOpen || !activeItem || currentIndex === null) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Full-screen photo view: ${activeItem.title}`}
      className="fixed inset-0 z-50 bg-[#050505]/96 backdrop-blur-md flex flex-col justify-between p-4 sm:p-8"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-4 max-w-6xl w-full mx-auto">
        <div className="text-xs tabular-nums tracking-[0.12em] text-[#b3aea4]">
          {String(currentIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close full-screen preview"
          className="inline-flex items-center justify-center w-11 h-11 border border-[#2f2d2a] text-[#f5f3ee] hover:border-[#c9a86a] hover:text-[#c9a86a] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a86a]"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Main Image Frame */}
      <div
        className="relative flex-1 flex items-center justify-center my-4 min-h-0 max-w-6xl w-full mx-auto"
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            onClose();
          }
        }}
      >
        {items.length > 1 && (
          <button
            type="button"
            onClick={onPrev}
            aria-label="Previous photo"
            className="absolute left-0 sm:left-2 z-10 inline-flex items-center justify-center w-11 h-11 bg-[#050505]/75 border border-[#f5f3ee]/25 text-[#f5f3ee] hover:border-[#c9a86a] hover:text-[#c9a86a] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a86a]"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        )}

        <div className="max-h-full max-w-full flex items-center justify-center overflow-hidden">
          <SiteImage
            src={activeItem.image}
            alt={activeItem.alt}
            eager
            objectPosition={activeItem.objectPosition}
            fallbackTitle={activeItem.title}
            className="max-h-[70vh] w-auto max-w-full object-contain border border-[#232220]"
          />
        </div>

        {items.length > 1 && (
          <button
            type="button"
            onClick={onNext}
            aria-label="Next photo"
            className="absolute right-0 sm:right-2 z-10 inline-flex items-center justify-center w-11 h-11 bg-[#050505]/75 border border-[#f5f3ee]/25 text-[#f5f3ee] hover:border-[#c9a86a] hover:text-[#c9a86a] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a86a]"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Caption */}
      <div className="max-w-6xl w-full mx-auto pt-4 border-t border-[#232220] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h3 className="font-serif text-2xl font-normal text-[#f5f3ee]">{activeItem.title}</h3>
          <p className="text-xs text-[#b3aea4] mt-0.5">
            {activeItem.category}
            <span aria-hidden="true" className="mx-2">
              ·
            </span>
            {activeItem.placeholderNote}
          </p>
        </div>
        <p className="text-xs text-[#9c968b] whitespace-nowrap">
          Press Esc to close{items.length > 1 ? ' · Use arrow keys to browse' : ''}
        </p>
      </div>
    </div>
  );
}
