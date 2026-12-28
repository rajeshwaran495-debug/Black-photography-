/**
 * SINGLE EDITABLE CONFIGURATION FILE FOR BLACK PHOTOGRAPHY
 * ---------------------------------------------------------
 * Edit business details, copy, services, gallery image links,
 * packages, and testimonials right here.
 *
 * NOTE: All photos and testimonials currently in this file are
 * clearly marked PLACEHOLDERS so you can easily replace them with
 * your real portfolio images and genuine client feedback.
 */

export type ServiceCategory =
  | 'Wedding'
  | 'Pre-wedding'
  | 'Birthday'
  | 'Baby Shoot'
  | 'Portrait'
  | 'Events'
  | 'Product';

export type GalleryFilter = 'All' | ServiceCategory;

export interface HeroSlide {
  id: string;
  image: string;
  alt: string;
  caption: string;
  objectPosition?: string;
  isPlaceholder: boolean;
}

export interface ServiceItem {
  id: string;
  number: string;
  category: ServiceCategory;
  title: string;
  description: string;
  image: string;
  alt: string;
  objectPosition?: string;
  isPlaceholder: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: ServiceCategory;
  image: string;
  alt: string;
  objectPosition?: string;
  imageClassName?: string;
  aspectClass?: string;
  placeholderNote: string;
}

export interface PackageItem {
  id: string;
  name: string;
  priceLabel: string;
  summary: string;
  features: string[];
  featured?: boolean;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  authorLabel: string;
  occasionLabel: string;
  isPlaceholder: boolean;
}

/**
 * Placeholder image paths generated locally in /src/assets/images/.
 * Replace any path below with your own image path (e.g. "/images/my-photo.jpg")
 * or hosted HTTPS URL.
 */
const PLACEHOLDER_IMAGES = {
  wedding: '/src/assets/images/hero_wedding_cinematic_1798439498245.jpg',
  preWedding: '/src/assets/images/hero_prewedding_editorial_1798439496708.jpg',
  portrait: '/src/assets/images/hero_portrait_studio_1798439497371.jpg',
  events: '/src/assets/images/service_events_celebration_1798439498223.jpg',
  baby: '/src/assets/images/service_baby_shoot_1798439497564.jpg',
  product: '/src/assets/images/service_product_luxury_1798439496727.jpg',
} as const;

export const SITE_CONFIG = {
  business: {
    name: 'BLACK PHOTOGRAPHY',
    shortName: 'BLACK',
    tagline: 'Quiet light, honest framing, and timeless imagery crafted to last.',
    phoneDisplay: '+91 9876543222',
    phoneDigits: '919876543222',
    email: 'rzchn@gmail.com',
    whatsappDefaultMessage:
      'Hello BLACK PHOTOGRAPHY, I would like to enquire about booking a photography session.',
    locationLabel: '[Your City / Studio Address Placeholder]',
    hoursLabel: '[Studio Hours Placeholder — e.g. By appointment]',
  },

  navLinks: [
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Packages', href: '#packages' },
    { label: 'Contact', href: '#booking' },
  ],

  hero: {
    primaryCta: 'Book a Shoot',
    secondaryCta: 'Call Now',
    placeholderBanner: 'Placeholder photography shown — replace links in src/config/siteConfig.ts',
    slides: [
      {
        id: 'slide-wedding',
        image: PLACEHOLDER_IMAGES.wedding,
        alt: 'Placeholder wedding photography of a couple under dark heritage arches with warm golden rim light',
        caption: 'Wedding Photography — Placeholder Photo',
        objectPosition: 'center 35%',
        isPlaceholder: true,
      },
      {
        id: 'slide-prewedding',
        image: PLACEHOLDER_IMAGES.preWedding,
        alt: 'Placeholder pre-wedding photography of a couple on a dusk terrace overlooking misty hills',
        caption: 'Pre-wedding Photography — Placeholder Photo',
        objectPosition: '38% 38%',
        isPlaceholder: true,
      },
      {
        id: 'slide-portrait',
        image: PLACEHOLDER_IMAGES.portrait,
        alt: 'Placeholder studio portrait against a deep black backdrop with warm directional lighting',
        caption: 'Portrait Photography — Placeholder Photo',
        objectPosition: 'center 25%',
        isPlaceholder: true,
      },
    ] as HeroSlide[],
  },

  about: {
    kicker: 'About Us',
    heading: 'Thoughtful photography framed in light and shadow.',
    paragraphs: [
      'BLACK PHOTOGRAPHY focuses on calm, natural storytelling across weddings, milestones, portraits, and commercial work. Every session is approached with attention to composition, clean lighting, and genuine moments.',
      'Replace this placeholder introduction in src/config/siteConfig.ts with your own studio story, working approach, and the regions you serve.',
    ],
    highlights: [
      {
        label: 'Approach',
        value: 'Natural direction and uncluttered composition tailored to each subject.',
      },
      {
        label: 'Coverage',
        value: 'Available for studio sessions, private celebrations, and on-location shoots.',
      },
      {
        label: 'Enquiries',
        value: 'Direct consultation by phone, email, or WhatsApp for custom dates and needs.',
      },
    ],
    image: PLACEHOLDER_IMAGES.portrait,
    imageAlt: 'Placeholder studio portrait representing BLACK PHOTOGRAPHY lighting style',
    imageCaption: 'Placeholder photo — replace in siteConfig.ts',
  },

  services: {
    kicker: 'Services',
    heading: 'Photography tailored to every occasion.',
    description:
      'Explore our core photography services. Select any service to jump to its gallery category or begin a WhatsApp booking enquiry.',
    items: [
      {
        id: 'wedding',
        number: '01',
        category: 'Wedding',
        title: 'Wedding',
        description:
          'Thoughtful coverage of ceremonies, family gatherings, and candid moments preserved with calm, classic editing.',
        image: PLACEHOLDER_IMAGES.wedding,
        alt: 'Placeholder wedding photography under stone arches',
        objectPosition: 'center 30%',
        isPlaceholder: true,
      },
      {
        id: 'pre-wedding',
        number: '02',
        category: 'Pre-wedding',
        title: 'Pre-wedding',
        description:
          'Relaxed outdoor or studio sessions shaped around natural light, clean backdrops, and your own pace.',
        image: PLACEHOLDER_IMAGES.preWedding,
        alt: 'Placeholder pre-wedding couple portrait at dusk',
        objectPosition: 'center 35%',
        isPlaceholder: true,
      },
      {
        id: 'birthday',
        number: '03',
        category: 'Birthday',
        title: 'Birthday',
        description:
          'Candid celebration coverage capturing decor details, warm gatherings, and unscripted family memories.',
        image: PLACEHOLDER_IMAGES.events,
        alt: 'Placeholder birthday celebration gathering in warm evening light',
        objectPosition: '28% 55%',
        isPlaceholder: true,
      },
      {
        id: 'baby-shoot',
        number: '04',
        category: 'Baby Shoot',
        title: 'Baby Shoot',
        description:
          'Gentle, comfortable newborn and milestone portraits framed with soft light and minimal distractions.',
        image: PLACEHOLDER_IMAGES.baby,
        alt: 'Placeholder newborn baby portrait on dark textured linen',
        objectPosition: 'center center',
        isPlaceholder: true,
      },
      {
        id: 'portrait',
        number: '05',
        category: 'Portrait',
        title: 'Portrait',
        description:
          'Individual, family, and professional studio portraits with balanced shadow, tone, and sharp detail.',
        image: PLACEHOLDER_IMAGES.portrait,
        alt: 'Placeholder studio portrait with dramatic warm side light',
        objectPosition: 'center 22%',
        isPlaceholder: true,
      },
      {
        id: 'events',
        number: '06',
        category: 'Events',
        title: 'Events',
        description:
          'Discreet documentary photography for private dinners, launches, receptions, and cultural gatherings.',
        image: PLACEHOLDER_IMAGES.events,
        alt: 'Placeholder evening event photography with warm candlelight',
        objectPosition: '75% 45%',
        isPlaceholder: true,
      },
      {
        id: 'product',
        number: '07',
        category: 'Product',
        title: 'Product',
        description:
          'Clean commercial still-life imagery designed for lookbooks, online stores, and brand presentations.',
        image: PLACEHOLDER_IMAGES.product,
        alt: 'Placeholder luxury product photography on dark basalt stone',
        objectPosition: 'center center',
        isPlaceholder: true,
      },
    ] as ServiceItem[],
  },

  gallery: {
    kicker: 'Gallery',
    heading: 'Selected frames.',
    description:
      'Placeholder gallery images shown below for preview. Filter by category and click any frame to view full screen.',
    filters: [
      'All',
      'Wedding',
      'Pre-wedding',
      'Birthday',
      'Baby Shoot',
      'Portrait',
      'Events',
      'Product',
    ] as GalleryFilter[],
    items: [
      {
        id: 'gal-wedding-1',
        title: 'Archway Ceremony Frame',
        category: 'Wedding',
        image: PLACEHOLDER_IMAGES.wedding,
        alt: 'Placeholder wedding photograph framed beneath stone archways',
        objectPosition: 'center 30%',
        placeholderNote: 'Placeholder photo — replace in src/config/siteConfig.ts',
      },
      {
        id: 'gal-prewedding-1',
        title: 'Dusk Terrace Portrait',
        category: 'Pre-wedding',
        image: PLACEHOLDER_IMAGES.preWedding,
        alt: 'Placeholder pre-wedding photograph overlooking misty hills at dusk',
        objectPosition: 'center 40%',
        placeholderNote: 'Placeholder photo — replace in src/config/siteConfig.ts',
      },
      {
        id: 'gal-portrait-1',
        title: 'Low-Key Studio Study',
        category: 'Portrait',
        image: PLACEHOLDER_IMAGES.portrait,
        alt: 'Placeholder studio portrait with Rembrandt lighting against black background',
        objectPosition: 'center 22%',
        placeholderNote: 'Placeholder photo — replace in src/config/siteConfig.ts',
      },
      {
        id: 'gal-birthday-1',
        title: 'Evening Toast Detail',
        category: 'Birthday',
        image: PLACEHOLDER_IMAGES.events,
        alt: 'Placeholder birthday celebration toast under warm golden lights',
        objectPosition: '32% 64%',
        imageClassName: 'scale-[1.45] origin-[32%_68%] group-hover:scale-[1.52]',
        placeholderNote: 'Placeholder photo — replace in src/config/siteConfig.ts',
      },
      {
        id: 'gal-baby-1',
        title: 'Quiet Window Portrait',
        category: 'Baby Shoot',
        image: PLACEHOLDER_IMAGES.baby,
        alt: 'Placeholder baby shoot portrait wrapped in ivory knit on dark linen',
        objectPosition: 'center center',
        placeholderNote: 'Placeholder photo — replace in src/config/siteConfig.ts',
      },
      {
        id: 'gal-product-1',
        title: 'Basalt Still Life',
        category: 'Product',
        image: PLACEHOLDER_IMAGES.product,
        alt: 'Placeholder commercial product photograph of a black watch and amber glass bottle',
        objectPosition: 'center center',
        placeholderNote: 'Placeholder photo — replace in src/config/siteConfig.ts',
      },
      {
        id: 'gal-events-1',
        title: 'Candlelit Reception Hall',
        category: 'Events',
        image: PLACEHOLDER_IMAGES.events,
        alt: 'Placeholder event photograph inside a warm chandelier-lit hall',
        objectPosition: 'center 45%',
        placeholderNote: 'Placeholder photo — replace in src/config/siteConfig.ts',
      },
      {
        id: 'gal-wedding-2',
        title: 'Golden Veil Detail',
        category: 'Wedding',
        image: PLACEHOLDER_IMAGES.wedding,
        alt: 'Placeholder wedding detail highlighting veil texture in golden backlight',
        objectPosition: '46% 36%',
        imageClassName: 'scale-[1.75] origin-[52%_38%] group-hover:scale-[1.82]',
        placeholderNote: 'Placeholder photo — replace in src/config/siteConfig.ts',
      },
      {
        id: 'gal-product-2',
        title: 'Amber Glass Study',
        category: 'Product',
        image: PLACEHOLDER_IMAGES.product,
        alt: 'Placeholder close-up product study of amber glass bottle',
        objectPosition: '76% 50%',
        imageClassName: 'scale-[1.65] origin-[78%_48%] group-hover:scale-[1.72]',
        placeholderNote: 'Placeholder photo — replace in src/config/siteConfig.ts',
      },
    ] as GalleryItem[],
  },

  packages: {
    kicker: 'Packages',
    heading: 'Structured around your shoot.',
    description:
      'Every event and session has its own scope. Reach out for a tailored quote based on your date, duration, and location.',
    items: [
      {
        id: 'basic',
        name: 'Basic',
        priceLabel: 'Contact for price',
        summary: 'Ideal for compact portrait, birthday, baby, or product sessions.',
        features: [
          'Single-session photography coverage',
          'Edited high-resolution digital gallery',
          'Light and color balancing across selected frames',
          '[Add custom deliverable note here]',
        ],
      },
      {
        id: 'standard',
        name: 'Standard',
        priceLabel: 'Contact for price',
        summary: 'Balanced coverage suited for pre-wedding shoots, parties, and intimate events.',
        features: [
          'Extended session or event coverage',
          'Curated edited digital gallery',
          'Combination of candid and posed framing',
          '[Add album or print option here]',
        ],
        featured: true,
      },
      {
        id: 'premium',
        name: 'Premium',
        priceLabel: 'Contact for price',
        summary: 'Comprehensive coverage tailored for weddings and full-scale occasions.',
        features: [
          'Full-event coverage planning and coordination',
          'Priority edited high-resolution gallery',
          'Dedicated pre-shoot consultation',
          '[Add custom team or keepsake options here]',
        ],
      },
    ] as PackageItem[],
  },

  testimonials: {
    kicker: 'Testimonials',
    heading: 'Client words.',
    disclaimer:
      'Placeholder testimonials below are templates only. Replace them with real client feedback inside src/config/siteConfig.ts.',
    items: [
      {
        id: 'test-1',
        quote:
          '[Placeholder testimonial — replace with a short note from a real client describing their experience, comfort during the shoot, and final gallery.]',
        authorLabel: '[Client Name Placeholder]',
        occasionLabel: 'Wedding Photography · Sample Entry',
        isPlaceholder: true,
      },
      {
        id: 'test-2',
        quote:
          '[Placeholder testimonial — replace with genuine feedback from a family, portrait, or baby shoot client once ready to publish.]',
        authorLabel: '[Client Name Placeholder]',
        occasionLabel: 'Portrait / Baby Shoot · Sample Entry',
        isPlaceholder: true,
      },
      {
        id: 'test-3',
        quote:
          '[Placeholder testimonial — replace with real comments from an event or commercial product photography booking.]',
        authorLabel: '[Client Name Placeholder]',
        occasionLabel: 'Events / Product · Sample Entry',
        isPlaceholder: true,
      },
    ] as TestimonialItem[],
  },

  booking: {
    kicker: 'Book a Shoot',
    heading: 'Start your enquiry.',
    description:
      'Share your preferred date, event type, and location. Submitting the form prepares your message and opens WhatsApp directly with all details filled in.',
    eventTypes: [
      'Wedding',
      'Pre-wedding',
      'Birthday',
      'Baby Shoot',
      'Portrait',
      'Events',
      'Product',
    ] as ServiceCategory[],
    submitLabel: 'Send Enquiry via WhatsApp',
  },

  footer: {
    note: 'Replace placeholder photos, studio location, and testimonials in src/config/siteConfig.ts.',
    copyrightHolder: 'BLACK PHOTOGRAPHY',
  },
} as const;
