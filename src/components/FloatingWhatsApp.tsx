import { MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { buildQuickWhatsAppUrl } from '../utils/booking';

export function FloatingWhatsApp() {
  const whatsappUrl = buildQuickWhatsAppUrl(
    SITE_CONFIG.business.phoneDigits,
    SITE_CONFIG.business.whatsappDefaultMessage,
  );

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat on WhatsApp with ${SITE_CONFIG.business.name} (${SITE_CONFIG.business.phoneDisplay})`}
      title="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#c9a86a] text-[#050505] shadow-lg shadow-black/50 hover:bg-[#ddc28d] transition-transform duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5f3ee] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505]"
    >
      <MessageCircle className="w-5 h-5" aria-hidden="true" />
    </a>
  );
}
