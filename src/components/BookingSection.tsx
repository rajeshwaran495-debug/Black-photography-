import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Mail, MessageCircle, Phone } from 'lucide-react';
import { SITE_CONFIG, type ServiceCategory } from '../config/siteConfig';
import {
  buildQuickWhatsAppUrl,
  buildTelHref,
  buildWhatsAppBookingUrl,
  formatBookingMessage,
  validateBookingForm,
  type BookingFormErrors,
  type BookingFormValues,
} from '../utils/booking';
import { FadeIn } from './FadeIn';

interface BookingSectionProps {
  preselectedEventType: ServiceCategory | '';
  preselectedPackageNote: string;
}

const EMPTY_FORM: BookingFormValues = {
  name: '',
  phone: '',
  eventType: '',
  date: '',
  location: '',
  message: '',
};

export function BookingSection({
  preselectedEventType,
  preselectedPackageNote,
}: BookingSectionProps) {
  const [formValues, setFormValues] = useState<BookingFormValues>(EMPTY_FORM);
  const [errors, setErrors] = useState<BookingFormErrors>({});
  const [submittedPayload, setSubmittedPayload] = useState<{
    url: string;
    message: string;
  } | null>(null);

  useEffect(() => {
    if (preselectedEventType) {
      setFormValues((prev) => ({ ...prev, eventType: preselectedEventType }));
      setErrors((prev) => ({ ...prev, eventType: undefined }));
      setSubmittedPayload(null);
    }
  }, [preselectedEventType]);

  useEffect(() => {
    if (preselectedPackageNote) {
      setFormValues((prev) => ({ ...prev, message: preselectedPackageNote }));
      setSubmittedPayload(null);
    }
  }, [preselectedPackageNote]);

  const handleFieldChange = (field: keyof BookingFormValues, value: string) => {
    setFormValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateBookingForm(formValues);
    if (!validation.isValid) {
      setErrors(validation.errors);
      setSubmittedPayload(null);
      return;
    }

    setErrors({});
    const url = buildWhatsAppBookingUrl(
      SITE_CONFIG.business.phoneDigits,
      SITE_CONFIG.business.name,
      formValues,
    );
    const message = formatBookingMessage(SITE_CONFIG.business.name, formValues);
    setSubmittedPayload({ url, message });

    // Open WhatsApp in a new tab using a real anchor click (safer than window.open in iframes)
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const telHref = buildTelHref(SITE_CONFIG.business.phoneDisplay);
  const quickWhatsAppUrl = buildQuickWhatsAppUrl(
    SITE_CONFIG.business.phoneDigits,
    SITE_CONFIG.business.whatsappDefaultMessage,
  );

  return (
    <section
      id="booking"
      aria-labelledby="booking-heading"
      className="py-20 sm:py-28 bg-[#090908] border-t border-[#232220]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Contact Information Column */}
          <FadeIn className="lg:col-span-5 space-y-10">
            <div>
              <p className="text-xs tracking-[0.14em] text-[#c9a86a] mb-4">
                {SITE_CONFIG.booking.kicker}
              </p>
              <h2
                id="booking-heading"
                className="font-serif font-normal text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.12] text-[#f5f3ee]"
              >
                {SITE_CONFIG.booking.heading}
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#b3aea4] max-w-[46ch]">
                {SITE_CONFIG.booking.description}
              </p>
            </div>

            <div className="pt-8 border-t border-[#232220] space-y-6">
              <div>
                <p className="text-xs tracking-[0.1em] text-[#c9a86a] mb-1.5">Phone</p>
                <a
                  href={telHref}
                  className="font-serif text-2xl text-[#f5f3ee] hover:text-[#c9a86a] transition-colors"
                >
                  {SITE_CONFIG.business.phoneDisplay}
                </a>
              </div>

              <div>
                <p className="text-xs tracking-[0.1em] text-[#c9a86a] mb-1.5">Email</p>
                <a
                  href={`mailto:${SITE_CONFIG.business.email}`}
                  className="inline-flex items-center gap-2 text-base text-[#d7d3ca] hover:text-[#c9a86a] transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-[#c9a86a] shrink-0" aria-hidden="true" />
                  {SITE_CONFIG.business.email}
                </a>
              </div>

              <div>
                <p className="text-xs tracking-[0.1em] text-[#c9a86a] mb-1.5">Location</p>
                <p className="text-sm text-[#b3aea4]">{SITE_CONFIG.business.locationLabel}</p>
                <p className="text-xs text-[#9c968b] mt-1">{SITE_CONFIG.business.hoursLabel}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={telHref}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-xs font-semibold tracking-[0.06em] text-[#050505] bg-[#c9a86a] hover:bg-[#ddc28d] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5f3ee]"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                Call Now
              </a>
              <a
                href={quickWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-xs font-medium tracking-[0.06em] text-[#f5f3ee] border border-[#3a3630] hover:border-[#c9a86a] hover:text-[#c9a86a] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a86a]"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                WhatsApp Chat
              </a>
            </div>
          </FadeIn>

          {/* Booking Form Column */}
          <FadeIn delayMs={90} className="lg:col-span-7">
            <div className="bg-[#0f0f0e] border border-[#232220] p-6 sm:p-10">
              {submittedPayload ? (
                <div className="space-y-6" role="status" aria-live="polite">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-6 h-6 text-[#c9a86a] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-serif text-3xl text-[#f5f3ee]">
                        WhatsApp message ready
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#b3aea4]">
                        Your booking details have been formatted for WhatsApp. If WhatsApp did not
                        open automatically in a new tab, use the button below.
                      </p>
                    </div>
                  </div>

                  <pre className="p-4 bg-[#090908] border border-[#232220] text-xs sm:text-sm leading-relaxed text-[#d7d3ca] whitespace-pre-wrap font-sans">
                    {submittedPayload.message}
                  </pre>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={submittedPayload.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-semibold tracking-[0.06em] text-[#050505] bg-[#c9a86a] hover:bg-[#ddc28d] transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      Open WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedPayload(null)}
                      className="px-6 py-3.5 text-xs font-medium tracking-[0.06em] text-[#f5f3ee] border border-[#3a3630] hover:border-[#c9a86a] transition-colors whitespace-nowrap"
                    >
                      Edit Details
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="block text-xs tracking-[0.08em] text-[#d7d3ca] mb-2"
                      >
                        Name *
                      </label>
                      <input
                        id="booking-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        value={formValues.name}
                        onChange={(e) => handleFieldChange('name', e.target.value)}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'booking-name-error' : undefined}
                        placeholder="Your full name"
                        className="w-full px-4 py-3 text-sm bg-[#090908] text-[#f5f3ee] placeholder:text-[#706c64] border border-[#2b2926] focus:border-[#c9a86a] focus:outline-none transition-colors"
                      />
                      {errors.name && (
                        <p id="booking-name-error" className="mt-1.5 text-xs text-[#e5a87a]">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="block text-xs tracking-[0.08em] text-[#d7d3ca] mb-2"
                      >
                        Phone *
                      </label>
                      <input
                        id="booking-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        required
                        value={formValues.phone}
                        onChange={(e) => handleFieldChange('phone', e.target.value)}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'booking-phone-error' : undefined}
                        placeholder="+91 98765 00000"
                        className="w-full px-4 py-3 text-sm bg-[#090908] text-[#f5f3ee] placeholder:text-[#706c64] border border-[#2b2926] focus:border-[#c9a86a] focus:outline-none transition-colors"
                      />
                      {errors.phone && (
                        <p id="booking-phone-error" className="mt-1.5 text-xs text-[#e5a87a]">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="booking-event-type"
                        className="block text-xs tracking-[0.08em] text-[#d7d3ca] mb-2"
                      >
                        Event Type *
                      </label>
                      <select
                        id="booking-event-type"
                        name="eventType"
                        required
                        value={formValues.eventType}
                        onChange={(e) => handleFieldChange('eventType', e.target.value)}
                        aria-invalid={Boolean(errors.eventType)}
                        aria-describedby={errors.eventType ? 'booking-event-error' : undefined}
                        className="w-full px-4 py-3 text-sm bg-[#090908] text-[#f5f3ee] border border-[#2b2926] focus:border-[#c9a86a] focus:outline-none transition-colors"
                      >
                        <option value="">Select event type</option>
                        {SITE_CONFIG.booking.eventTypes.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                      {errors.eventType && (
                        <p id="booking-event-error" className="mt-1.5 text-xs text-[#e5a87a]">
                          {errors.eventType}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-date"
                        className="block text-xs tracking-[0.08em] text-[#d7d3ca] mb-2"
                      >
                        Date *
                      </label>
                      <input
                        id="booking-date"
                        name="date"
                        type="date"
                        required
                        value={formValues.date}
                        onChange={(e) => handleFieldChange('date', e.target.value)}
                        aria-invalid={Boolean(errors.date)}
                        aria-describedby={errors.date ? 'booking-date-error' : undefined}
                        className="w-full px-4 py-3 text-sm bg-[#090908] text-[#f5f3ee] border border-[#2b2926] focus:border-[#c9a86a] focus:outline-none transition-colors [color-scheme:dark]"
                      />
                      {errors.date && (
                        <p id="booking-date-error" className="mt-1.5 text-xs text-[#e5a87a]">
                          {errors.date}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-location"
                      className="block text-xs tracking-[0.08em] text-[#d7d3ca] mb-2"
                    >
                      Location *
                    </label>
                    <input
                      id="booking-location"
                      name="location"
                      type="text"
                      required
                      value={formValues.location}
                      onChange={(e) => handleFieldChange('location', e.target.value)}
                      aria-invalid={Boolean(errors.location)}
                      aria-describedby={errors.location ? 'booking-location-error' : undefined}
                      placeholder="City, venue, or studio preference"
                      className="w-full px-4 py-3 text-sm bg-[#090908] text-[#f5f3ee] placeholder:text-[#706c64] border border-[#2b2926] focus:border-[#c9a86a] focus:outline-none transition-colors"
                    />
                    {errors.location && (
                      <p id="booking-location-error" className="mt-1.5 text-xs text-[#e5a87a]">
                        {errors.location}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-message"
                      className="block text-xs tracking-[0.08em] text-[#d7d3ca] mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      id="booking-message"
                      name="message"
                      rows={4}
                      value={formValues.message}
                      onChange={(e) => handleFieldChange('message', e.target.value)}
                      placeholder="Share timing, package preference, or any details you would like us to know."
                      className="w-full px-4 py-3 text-sm bg-[#090908] text-[#f5f3ee] placeholder:text-[#706c64] border border-[#2b2926] focus:border-[#c9a86a] focus:outline-none transition-colors resize-y"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 text-xs font-semibold tracking-[0.08em] text-[#050505] bg-[#c9a86a] hover:bg-[#ddc28d] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5f3ee] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f0f0e]"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    {SITE_CONFIG.booking.submitLabel}
                  </button>
                </form>
              )}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
