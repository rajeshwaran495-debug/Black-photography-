import { SITE_CONFIG } from '../config/siteConfig';
import { FadeIn } from './FadeIn';

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="py-20 sm:py-28 bg-[#050505] border-t border-[#232220]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <FadeIn className="max-w-2xl mb-14">
          <p className="text-xs tracking-[0.14em] text-[#c9a86a] mb-4">
            {SITE_CONFIG.testimonials.kicker}
          </p>
          <h2
            id="testimonials-heading"
            className="font-serif font-normal text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.12] text-[#f5f3ee]"
          >
            {SITE_CONFIG.testimonials.heading}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#b3aea4]">
            {SITE_CONFIG.testimonials.disclaimer}
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SITE_CONFIG.testimonials.items.map((item, idx) => (
            <FadeIn key={item.id} delayMs={idx * 70} className="h-full">
              <figure className="h-full flex flex-col justify-between p-7 bg-[#0c0c0b] border border-[#232220]">
                <blockquote className="text-[15px] leading-relaxed text-[#d7d3ca]">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-8 pt-5 border-t border-[#232220]">
                  <p className="font-serif text-xl text-[#f5f3ee]">{item.authorLabel}</p>
                  <p className="mt-1 text-xs text-[#c9a86a]">{item.occasionLabel}</p>
                </figcaption>
              </figure>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
