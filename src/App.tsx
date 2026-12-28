/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { BookingSection } from './components/BookingSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSlideshow } from './components/HeroSlideshow';
import { LightboxModal } from './components/LightboxModal';
import { Navbar } from './components/Navbar';
import { PackagesSection } from './components/PackagesSection';
import { ServicesSection } from './components/ServicesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import type { GalleryFilter, GalleryItem, ServiceCategory } from './config/siteConfig';
import { getWrappedSlideIndex } from './utils/booking';

export default function App() {
  const [galleryFilter, setGalleryFilter] = useState<GalleryFilter>('All');
  const [lightboxItems, setLightboxItems] = useState<GalleryItem[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [preselectedEventType, setPreselectedEventType] = useState<ServiceCategory | ''>('');
  const [preselectedPackageNote, setPreselectedPackageNote] = useState('');

  const scrollToSection = useCallback((id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectGalleryCategory = useCallback(
    (category: ServiceCategory) => {
      setGalleryFilter(category);
      scrollToSection('gallery');
    },
    [scrollToSection],
  );

  const handleEnquireService = useCallback(
    (category: ServiceCategory) => {
      setPreselectedEventType(category);
      scrollToSection('booking');
    },
    [scrollToSection],
  );

  const handleSelectPackage = useCallback(
    (packageName: string) => {
      setPreselectedPackageNote(`I would like to enquire about the ${packageName} package.`);
      scrollToSection('booking');
    },
    [scrollToSection],
  );

  const handleOpenLightbox = useCallback((items: GalleryItem[], index: number) => {
    setLightboxItems(items);
    setLightboxIndex(index);
  }, []);

  const handleCloseLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const handlePrevLightbox = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : getWrappedSlideIndex(prev, -1, lightboxItems.length),
    );
  }, [lightboxItems.length]);

  const handleNextLightbox = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : getWrappedSlideIndex(prev, 1, lightboxItems.length),
    );
  }, [lightboxItems.length]);

  return (
    <div className="min-h-screen bg-[#050505] text-[#f5f3ee]">
      <Navbar />

      <main>
        <HeroSlideshow />
        <AboutSection />
        <ServicesSection
          onSelectCategory={handleSelectGalleryCategory}
          onEnquireService={handleEnquireService}
        />
        <GallerySection
          activeFilter={galleryFilter}
          onFilterChange={setGalleryFilter}
          onOpenLightbox={handleOpenLightbox}
        />
        <PackagesSection onSelectPackage={handleSelectPackage} />
        <TestimonialsSection />
        <BookingSection
          preselectedEventType={preselectedEventType}
          preselectedPackageNote={preselectedPackageNote}
        />
      </main>

      <Footer />
      <FloatingWhatsApp />

      <LightboxModal
        items={lightboxItems}
        currentIndex={lightboxIndex}
        onClose={handleCloseLightbox}
        onPrev={handlePrevLightbox}
        onNext={handleNextLightbox}
      />
    </div>
  );
}
