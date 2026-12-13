/**
 * Single source of truth for business facts used across the site.
 * Facts come from docs/site-content.md (private, not committed).
 */

export const site = {
  name: 'Livingood Wellness Center',
  tagline: 'Find your balance.',
  /** The line from the studio's business card. */
  mission: 'We are helping people to be in balance.',
  description:
    'Massage therapy in Hudson, MA. Mariya Fishman, Licensed Massage Therapist, brings over 30 years of experience with seniors, athletes, children and everyone in between.',
  /** Canonical site URL. Used for Open Graph and JSON-LD. */
  url: 'https://livingoodwellness.com',
  practitioner: {
    name: 'Mariya Fishman',
    title: 'Licensed Massage Therapist',
    /** Display the license only once the number is supplied. */
    license: '',
  },
  phone: {
    display: '978-493-6171',
    e164: '+19784936171',
    tel: 'tel:+19784936171',
    sms: 'sms:+19784936171',
  },
  email: 'mariyafishmanavatar@gmail.com',
  address: {
    street: '157 Marlboro Street',
    city: 'Hudson',
    state: 'MA',
    zip: '01749',
    note: 'Private home with a dedicated studio. By appointment only.',
  },
  onlineBookingEnabled: false,
  bookingUrl:
    'https://www.massagebook.com/therapists/livingood-wellness-center/services?src=external',
} as const;

export const fullAddress = `${site.address.street}, ${site.address.city}, ${site.address.state} ${site.address.zip}`;
export const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}`;
export const quote = 'My husband asked if maybe it was time to retire. I said no. I love my work.';

/** The doctor whose work inspired Mariya's recovery and the studio's name. */
export const inspiration = {
  name: 'Dr. Blake Livingood',
  website: 'https://drlivingood.com/',
  socials: [
    { label: 'YouTube', href: 'https://www.youtube.com/@DrLivingood' },
    { label: 'Instagram', href: 'https://www.instagram.com/drlivingood/' },
    { label: 'Facebook', href: 'https://www.facebook.com/drlivingood' },
  ],
} as const;

export const hours = [
  { days: 'Mon, Wed, Fri', time: '9:00 AM – 7:00 PM' },
  { days: 'Tue, Thu', time: '2:00 PM – 7:00 PM' },
  { days: 'Sat', time: 'By appointment' },
  { days: 'Sun', time: 'Closed' },
] as const;

/** schema.org OpeningHoursSpecification input. */
export const openingHours = [
  { days: ['Monday', 'Wednesday', 'Friday'], opens: '09:00', closes: '19:00' },
  { days: ['Tuesday', 'Thursday'], opens: '14:00', closes: '19:00' },
] as const;

export const massage = {
  sessions: [
    { duration: '60 min', price: '$100' },
    { duration: '90 min', price: '$130' },
    { duration: '120 min', price: '$160' },
  ],
  modalities: [
    { name: 'Swedish and relaxation', tagline: 'Time to slow down' },
    { name: 'Deep tissue and therapeutic', tagline: 'Focused, hands-on care' },
    { name: 'Sports and recovery', tagline: 'For your active life' },
    { name: 'Gentle massage for seniors', tagline: 'Care at your pace' },
    { name: 'Infant-massage instruction', tagline: 'For parents' },
    { name: 'Lymphatic drainage', tagline: 'Gentle and trained' },
  ],
  audiences: [
    'Seniors',
    'Athletes',
    'Children and parents',
    'Chronic pain',
    'Post-injury recovery',
    'Relaxation',
  ],
} as const;

export const packages = {
  note: '6 sessions, prepaid',
  items: [
    { duration: '45 min', price: '$350', savings: 'Save $40' },
    { duration: '60 min', price: '$435', savings: 'Save $45' },
    { duration: '75 min', price: '$550', savings: 'Save $50' },
    { duration: '90 min', price: '$660', savings: 'Save $60' },
    { duration: '120 min', price: '$850', savings: 'Save $80' },
  ],
} as const;

export const membership = {
  price: '$80',
  period: 'month',
  description: 'One 60-minute massage each month. Extra sessions are available at the member rate.',
} as const;

export const bemer = {
  name: 'Bemer circulation session',
  price: '$250',
  duration: '30 min',
  description:
    'A pulsed electromagnetic (PEMF) session that temporarily improves local blood circulation and supports muscle recovery.',
  disclaimer:
    'BEMER is not intended to diagnose, treat, cure or prevent any disease. Individual results vary.',
} as const;

/** Mariya's personal recommendation. She is an independent LifeWave Brand Partner; orders go through her partner link. */
export const lifewave = {
  name: 'LifeWave patches',
  url: 'https://lifewave.com/mira',
  description:
    'Mariya uses LifeWave phototherapy patches herself and recommends them to clients. They are ordered directly from LifeWave through her partner link.',
  disclaimer:
    'Mariya is an independent LifeWave Brand Partner and may earn a commission on orders placed through this link. LifeWave patches are not intended to diagnose, treat, cure or prevent any disease.',
} as const;

/** The booking flow, as explained on the home and book pages. */
export const howItWorks = [
  {
    title: 'Choose your time',
    text: site.onlineBookingEnabled
      ? 'Pick a service and an appointment on the booking page.'
      : 'Call or text Mariya to choose a service and find a time that works for you.',
  },
  {
    title: 'A little about you',
    text: 'New clients get a short intake form by email before the visit.',
  },
  {
    title: 'Come as you are',
    text: 'Visit the quiet home studio in Hudson. Pay online or in person with cash, Venmo, or card.',
  },
] as const;

export const goodToKnow = [
  'By appointment, in a quiet home studio in Hudson.',
  'Receipts provided for insurance reimbursement or HSA/FSA.',
  'New clients receive a short intake form from MassageBook after booking.',
  'Pay online or in person with cash, Venmo, or card.',
] as const;
