import { ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG, type ServiceCategory } from '../config/siteConfig';
import { FadeIn } from './FadeIn';
import { SiteImage } from './SiteImage';

interface ServicesSectionProps {
  onSelectCategory: (category: ServiceCategory) => void;
  onEnquireService: (category: ServiceCategory) => void;
}

export function ServicesSection({ onSelectCategory, onEnquireService }: ServicesSectionProps) {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="py-20 sm:py-28 bg-[#090908] border-t border-[#232220]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <FadeIn className="max-w-2xl mb-14">
          <p className="text-xs tracking-[0.14em] text-[#c9a86a] mb-4">
            {SITE_CONFIG.services.kicker}
          </p>
          <h2
            id="services-heading"
            className="font-serif font-normal text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.12] text-[#f5f3ee]"
          >
            {SITE_CONFIG.services.heading}
          </h2>
          <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-[#b3aea4]">
            {SITE_CONFIG.services.description}
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SITE_CONFIG.services.items.map((service, index) => (
            <FadeIn
              key={service.id}
              delayMs={Math.min(index * 50, 250)}
              className={index === 0 ? 'md:col-span-2 lg:col-span-2' : ''}
            >
              <article className="group h-full flex flex-col bg-[#0f0f0e] border border-[#232220] hover:border-[#c9a86a]/55 transition-colors duration-200">
                <div
                  className={`relative w-full overflow-hidden bg-[#141413] ${
                    index === 0 ? 'aspect-[16/9] lg:aspect-[16/8]' : 'aspect-[4/3]'
                  }`}
                >
                  <SiteImage
                    src={service.image}
                    alt={service.alt}
                    objectPosition={service.objectPosition}
                    fallbackTitle={`${service.title} — Placeholder`}
                    className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>

                <div className="p-6 flex flex-col flex-1 justify-between gap-6">
                  <div>
                    <p className="text-xs tabular-nums tracking-[0.12em] text-[#c9a86a]">
                      {service.number}. {service.isPlaceholder ? 'Placeholder Photo' : service.category}
                    </p>
                    <h3 className="mt-2 font-serif text-2xl sm:text-[1.75rem] font-normal text-[#f5f3ee]">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#b3aea4]">
                      {service.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#232220] flex items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => onSelectCategory(service.category)}
                      className="text-xs font-medium tracking-[0.06em] text-[#d7d3ca] hover:text-[#c9a86a] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#c9a86a]"
                    >
                      View gallery
                    </button>
                    <button
                      type="button"
                      onClick={() => onEnquireService(service.category)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.06em] text-[#c9a86a] hover:text-[#ddc28d] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#c9a86a]"
                    >
                      Enquire
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
