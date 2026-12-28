import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildQuickWhatsAppUrl,
  buildTelHref,
  buildWhatsAppBookingUrl,
  filterGalleryItems,
  formatBookingMessage,
  getWrappedSlideIndex,
  sanitizePhoneDigits,
  validateBookingForm,
} from './booking';
import { SITE_CONFIG } from '../config/siteConfig';

test('sanitizePhoneDigits strips spaces, plus signs, and punctuation', () => {
  assert.equal(sanitizePhoneDigits('+91 9876543222'), '919876543222');
  assert.equal(sanitizePhoneDigits('(+91) 987-654-3222'), '919876543222');
});

test('buildTelHref returns a dialable tel link', () => {
  assert.equal(buildTelHref('+91 9876543222'), 'tel:+919876543222');
});

test('validateBookingForm rejects empty required fields', () => {
  const result = validateBookingForm({
    name: '',
    phone: '123',
    eventType: '',
    date: '',
    location: '   ',
    message: '',
  });
  assert.equal(result.isValid, false);
  assert.ok(result.errors.name);
  assert.ok(result.errors.phone);
  assert.ok(result.errors.eventType);
  assert.ok(result.errors.date);
  assert.ok(result.errors.location);
});

test('validateBookingForm accepts valid complete booking input', () => {
  const result = validateBookingForm({
    name: 'Asha Nair',
    phone: '+91 9876500000',
    eventType: 'Wedding',
    date: '2026-12-30',
    location: 'Kochi',
    message: 'Full day inquiry',
  });
  assert.equal(result.isValid, true);
  assert.deepEqual(result.errors, {});
});

test('formatBookingMessage and buildWhatsAppBookingUrl encode all entered fields', () => {
  const values = {
    name: 'Rahul K',
    phone: '+91 9876511111',
    eventType: 'Pre-wedding' as const,
    date: '2027-01-15',
    location: 'Munnar',
    message: 'Sunrise outdoor session',
  };
  const message = formatBookingMessage('BLACK PHOTOGRAPHY', values);
  assert.match(message, /BLACK PHOTOGRAPHY/);
  assert.match(message, /Name: Rahul K/);
  assert.match(message, /Event Type: Pre-wedding/);
  assert.match(message, /Preferred Date: 2027-01-15/);
  assert.match(message, /Location: Munnar/);
  assert.match(message, /Message: Sunrise outdoor session/);

  const url = buildWhatsAppBookingUrl('919876543222', 'BLACK PHOTOGRAPHY', values);
  assert.ok(url.startsWith('https://wa.me/919876543222?text='));
  assert.equal(decodeURIComponent(url.split('?text=')[1]), message);
});

test('buildQuickWhatsAppUrl creates valid prefilled link', () => {
  const url = buildQuickWhatsAppUrl('+91 9876543222', 'Hello there');
  assert.equal(url, 'https://wa.me/919876543222?text=Hello%20there');
});

test('filterGalleryItems returns all items or exact category matches', () => {
  const all = filterGalleryItems(SITE_CONFIG.gallery.items, 'All');
  assert.equal(all.length, SITE_CONFIG.gallery.items.length);

  const weddings = filterGalleryItems(SITE_CONFIG.gallery.items, 'Wedding');
  assert.ok(weddings.length > 0);
  assert.ok(weddings.every((item) => item.category === 'Wedding'));

  const baby = filterGalleryItems(SITE_CONFIG.gallery.items, 'Baby Shoot');
  assert.ok(baby.length > 0);
  assert.ok(baby.every((item) => item.category === 'Baby Shoot'));
});

test('getWrappedSlideIndex wraps cleanly in both directions', () => {
  assert.equal(getWrappedSlideIndex(0, -1, 3), 2);
  assert.equal(getWrappedSlideIndex(2, 1, 3), 0);
  assert.equal(getWrappedSlideIndex(1, 1, 3), 2);
  assert.equal(getWrappedSlideIndex(0, 1, 0), 0);
});
