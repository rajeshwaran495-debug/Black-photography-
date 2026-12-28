import { Check } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { FadeIn } from './FadeIn';

interface PackagesSectionProps {
  onSelectPackage: (packageName: string) => void;
}

export function PackagesSection({ onSelectPackage }: PackagesSectionProps) {
  return (
    <section
      id="packages"
      aria-labelledby="packages-heading"
      className="py-20 sm:py-28 bg-[#090908] border-t border-[#232220]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <FadeIn className="max-w-2xl mb-14">
          <p className="text-xs tracking-[0.14em] text-[#c9a86a] mb-4">
            {SITE_CONFIG.packages.kicker}
          </p>
          <h2
            id="packages-heading"
            className="font-serif font-normal text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.12] text-[#f5f3ee]"
          >
            {SITE_CONFIG.packages.heading}
          </h2>
          <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-[#b3aea4]">
            {SITE_CONFIG.packages.description}
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {SITE_CONFIG.packages.items.map((pkg, idx) => (
            <FadeIn key={pkg.id} delayMs={idx * 70} className="h-full">
              <article
                className={`h-full flex flex-col justify-between p-8 bg-[#0f0f0e] border transition-colors duration-200 ${
                  pkg.featured
                    ? 'border-[#c9a86a]/65'
                    : 'border-[#232220] hover:border-[#3a3630]'
                }`}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-serif text-3xl font-normal text-[#f5f3ee]">{pkg.name}</h3>
                    {pkg.featured && (
                      <span className="text-xs tracking-[0.1em] text-[#c9a86a]">Flexible</span>
                    )}
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#b3aea4]">{pkg.summary}</p>

                  <div className="mt-6 pt-6 border-t border-[#232220]">
                    <p className="font-serif text-2xl text-[#c9a86a]">{pkg.priceLabel}</p>
                  </div>

                  <ul className="mt-6 space-y-3.5">
                    {pkg.features.map((feature, featureIdx) => (
                      <li key={featureIdx} className="flex items-start gap-3 text-sm text-[#d7d3ca]">
                        <Check
                          className="w-4 h-4 text-[#c9a86a] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-10 pt-6 border-t border-[#232220]">
                  <button
                    type="button"
                    onClick={() => onSelectPackage(pkg.name)}
                    className={`w-full py-3.5 px-5 text-xs font-semibold tracking-[0.06em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a86a] ${
                      pkg.featured
                        ? 'bg-[#c9a86a] text-[#050505] hover:bg-[#ddc28d]'
                        : 'bg-transparent text-[#f5f3ee] border border-[#3a3630] hover:border-[#c9a86a] hover:text-[#c9a86a]'
                    }`}
                  >
                    Enquire for {pkg.name}
                  </button>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
