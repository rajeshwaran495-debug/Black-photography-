import type { GalleryFilter, GalleryItem, ServiceCategory } from '../config/siteConfig';

export interface BookingFormValues {
  name: string;
  phone: string;
  eventType: ServiceCategory | '';
  date: string;
  location: string;
  message: string;
}

export type BookingFormErrors = Partial<Record<keyof BookingFormValues, string>>;

export function sanitizePhoneDigits(phone: string): string {
  return phone.replace(/\D/g, '');
}

export function buildTelHref(phoneDisplay: string): string {
  const digits = sanitizePhoneDigits(phoneDisplay);
  return digits ? `tel:+${digits}` : 'tel:';
}

export function buildQuickWhatsAppUrl(phoneDigits: string, message: string): string {
  const cleanDigits = sanitizePhoneDigits(phoneDigits);
  const encoded = encodeURIComponent(message.trim());
  return `https://wa.me/${cleanDigits}?text=${encoded}`;
}

export function formatBookingMessage(businessName: string, values: BookingFormValues): string {
  const lines = [
    `Hello ${businessName}, I would like to book a shoot.`,
    '',
    `Name: ${values.name.trim()}`,
    `Phone: ${values.phone.trim()}`,
    `Event Type: ${values.eventType.trim()}`,
    `Preferred Date: ${values.date.trim()}`,
    `Location: ${values.location.trim()}`,
  ];

  if (values.message.trim()) {
    lines.push(`Message: ${values.message.trim()}`);
  }

  return lines.join('\n');
}

export function buildWhatsAppBookingUrl(
  phoneDigits: string,
  businessName: string,
  values: BookingFormValues,
): string {
  const message = formatBookingMessage(businessName, values);
  return buildQuickWhatsAppUrl(phoneDigits, message);
}

export function validateBookingForm(values: BookingFormValues): {
  isValid: boolean;
  errors: BookingFormErrors;
} {
  const errors: BookingFormErrors = {};

  if (!values.name.trim()) {
    errors.name = 'Please enter your name.';
  }

  const phoneDigits = sanitizePhoneDigits(values.phone);
  if (!values.phone.trim()) {
    errors.phone = 'Please enter your phone number.';
  } else if (phoneDigits.length < 7) {
    errors.phone = 'Please enter a valid phone number.';
  }

  if (!values.eventType.trim()) {
    errors.eventType = 'Please select an event type.';
  }

  if (!values.date.trim()) {
    errors.date = 'Please choose a preferred date.';
  }

  if (!values.location.trim()) {
    errors.location = 'Please enter the shoot location.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function filterGalleryItems(items: readonly GalleryItem[], filter: GalleryFilter): GalleryItem[] {
  if (filter === 'All') {
    return [...items];
  }
  return items.filter((item) => item.category === filter);
}

export function getWrappedSlideIndex(currentIndex: number, delta: number, total: number): number {
  if (total <= 0) return 0;
  return (currentIndex + delta + total) % total;
}
