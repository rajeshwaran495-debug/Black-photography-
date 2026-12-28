import { Phone } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { buildQuickWhatsAppUrl, buildTelHref } from '../utils/booking';

export function Footer() {
  const telHref = buildTelHref(SITE_CONFIG.business.phoneDisplay);
  const whatsappUrl = buildQuickWhatsAppUrl(
    SITE_CONFIG.business.phoneDigits,
    SITE_CONFIG.business.whatsappDefaultMessage,
  );
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#050505] border-t border-[#232220] py-14">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#1c1b19]">
          <div className="md:col-span-5 space-y-3">
            <a
              href="#top"
              className="font-serif text-2xl tracking-[0.14em] text-[#f5f3ee] inline-block"
            >
              {SITE_CONFIG.business.name}
            </a>
            <p className="text-sm text-[#b3aea4] max-w-sm leading-relaxed">
              {SITE_CONFIG.business.tagline}
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="text-xs tracking-[0.12em] text-[#c9a86a]">Sections</p>
            <ul className="space-y-2 text-sm text-[#b3aea4]">
              {SITE_CONFIG.navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="hover:text-[#f5f3ee] transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <p className="text-xs tracking-[0.12em] text-[#c9a86a]">Contact</p>
            <div className="space-y-1.5 text-sm text-[#d7d3ca]">
              <p>
                <a href={telHref} className="hover:text-[#c9a86a] transition-colors">
                  {SITE_CONFIG.business.phoneDisplay}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${SITE_CONFIG.business.email}`}
                  className="hover:text-[#c9a86a] transition-colors"
                >
                  {SITE_CONFIG.business.email}
                </a>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-3">
              <a
                href={telHref}
                className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.06em] text-[#c9a86a] hover:text-[#ddc28d] transition-colors"
              >
                <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                Call Now
              </a>
              <span aria-hidden="true" className="text-[#3a3630]">
                ·
              </span>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-medium tracking-[0.06em] text-[#d7d3ca] hover:text-[#c9a86a] transition-colors"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#9c968b]">
          <p>
            &copy; {currentYear} {SITE_CONFIG.footer.copyrightHolder}. All rights reserved.
          </p>
          <p>{SITE_CONFIG.footer.note}</p>
        </div>
      </div>
    </footer>
  );
}
