export const siteConfig = {
  companyName: 'Puneet Auto Gas Pvt. Ltd.',
  coBrandName: 'Puneet Tyre & Battery Co.',
  shortBrandName: 'Puneet Auto Gas',
  monogram: 'P',
  logoImage: '/images/logo.png',
  city: 'Lucknow, India',
  yearsServed: '18+',
  phone: '+917311166639',
  phoneDisplay: '+91 7311166639',
  whatsappNumber: '917311166639',
  email: 'puneetautogas@gmail.com',
  workingHours: 'Mon – Sun: 9:30 AM – 8:00 PM',
  aboutShort:
    'Where quality meets affordability. Serving Lucknow for 18+ years with RTO & PESO-approved CNG fitment, cylinder hydrotesting, Odysse/Tez/Mayuri EVs, branded tyres, and Exide batteries & solar.',
  headOfficeAddress:
    '18 Batha Sabauli, Vinayak Puram, Behind Vin Palace, Ring Road, Lucknow, Uttar Pradesh',
  defaultWhatsAppMessage:
    'Hello Puneet Auto Gas Team, I would like to enquire about CNG Kit / Hydrotesting / EV / Tyre / Battery services in Lucknow.',
  socialLinks: {
    whatsapp:
      'https://wa.me/917311166639?text=Hello%20Puneet%20Auto%20Gas%20Team%2C%20I%20would%20like%20to%20book%20a%20service%20or%20request%20a%20quote.',
    instagram: 'https://www.instagram.com/puneetautogas/',
    facebook: 'https://www.facebook.com/puneetautogas/',
    youtube: 'https://www.youtube.com/@puneetautogas',
  },
  navLinks: [
    { label: 'Home', path: '/' },
    { label: 'Services & Products', path: '/services' },
    { label: 'Branches', path: '/branches' },
    { label: 'Team', path: '/team' },
    { label: 'Gallery & Before/After', path: '/gallery' },
    { label: 'Notices & Docs', path: '/notices-docs' },
    { label: 'Blogs', path: '/blogs' },
  ],
  hero: {
    badge: '18+ Years of Trusted Service in Lucknow',
    headline: "Lucknow's Complete CNG, Hydrotesting, EV, Tyre & Battery Hub",
    subheadline:
      'RTO & PESO-approved Sequential CNG conversion kits, 3-year cylinder hydrotesting, Odysse & Tez/Mayuri EVs, CEAT/Apollo/Yokohama tyres, and Exide batteries & solar solutions across 6 active Lucknow branches.',
    primaryCta: { label: 'Book CNG / Service', path: '/contact' },
    secondaryCta: { label: 'WhatsApp Us' },
    image: '/images/hero/hero-cng-ev-hub.svg',
    highlights: [
      'RTO Endorsement Support',
      'PESO-Certified Hydrotesting',
      '6 Lucknow Branches',
      'Authorized EV, Tyre & Exide Dealer',
    ],
  },
  milestones: [
    { value: 18, suffix: '+', label: 'Years Serving Lucknow' },
    { value: 6, suffix: '', label: 'Active Branches' },
    { value: 1000, suffix: '+', label: 'Happy Customers' },
    { value: 100, suffix: '%', label: 'RTO & PESO Compliant' },
  ],
  calculatorDefaults: {
    petrolPricePerLitre: 94.65,
    cngPricePerKg: 92.5,
    petrolMileageKmPerL: 15,
    cngMileageKmPerKg: 24,
    defaultDailyKm: 45,
  },
};

export function buildWhatsAppUrl(phoneDigits = siteConfig.whatsappNumber, message = siteConfig.defaultWhatsAppMessage) {
  const cleanDigits = String(phoneDigits).replace(/\D/g, '');
  const normalized = cleanDigits.length === 10 ? `91${cleanDigits}` : cleanDigits;
  return `https://wa.me/${normalized}?text=${encodeURIComponent(message)}`;
}

export function buildTelUrl(phoneDigits = siteConfig.phone) {
  const clean = String(phoneDigits).replace(/[^\d+]/g, '');
  return `tel:${clean.startsWith('+') ? clean : clean.length === 10 ? `+91${clean}` : `+${clean}`}`;
}
