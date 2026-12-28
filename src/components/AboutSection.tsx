import { SITE_CONFIG } from '../config/siteConfig';
import { FadeIn } from './FadeIn';
import { SiteImage } from './SiteImage';

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-20 sm:py-28 bg-[#050505] border-t border-[#232220]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          <FadeIn className="lg:col-span-6 flex flex-col justify-between gap-10">
            <div>
              <p className="text-xs tracking-[0.14em] text-[#c9a86a] mb-4">
                {SITE_CONFIG.about.kicker}
              </p>
              <h2
                id="about-heading"
                className="font-serif font-normal text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.12] text-[#f5f3ee]"
              >
                {SITE_CONFIG.about.heading}
              </h2>
              <div className="mt-6 space-y-4 max-w-[60ch] text-[15px] sm:text-base leading-relaxed text-[#b3aea4]">
                {SITE_CONFIG.about.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="pt-8 border-t border-[#232220] grid grid-cols-1 sm:grid-cols-3 gap-6">
              {SITE_CONFIG.about.highlights.map((item) => (
                <div key={item.label} className="space-y-1.5">
                  <p className="text-xs tracking-[0.1em] text-[#c9a86a]">{item.label}</p>
                  <p className="text-sm leading-relaxed text-[#d7d3ca]">{item.value}</p>
                </div>
              ))}
            </div>
          </FadeIn>

          <FadeIn delayMs={100} className="lg:col-span-6 flex flex-col">
            <figure className="flex-1 flex flex-col">
              <div className="relative w-full aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[420px] overflow-hidden bg-[#0d0d0d] border border-[#232220]">
                <SiteImage
                  src={SITE_CONFIG.about.image}
                  alt={SITE_CONFIG.about.imageAlt}
                  objectPosition="center 22%"
                  fallbackTitle="About — Placeholder Photo"
                  className="w-full h-full"
                />
              </div>
              <figcaption className="mt-3 text-xs text-[#9c968b]">
                {SITE_CONFIG.about.imageCaption}
              </figcaption>
            </figure>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
