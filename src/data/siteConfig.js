export const siteConfig = {
  companyName: 'Puneet Auto Gas Pvt. Ltd.',
  coBrandName: 'Puneet Tyre & Battery Co.',
  groupName: 'Puneet — The Group of Companies',
  shortBrandName: 'Puneet Auto Gas',
  monogram: 'P',
  logoImage: '/images/logo.png',
  city: 'Lucknow, India',
  yearsServed: '28+',
  foundedYear: '1998',
  registeredYear: '2004',
  incorporatedYear: '2014',
  phone: '+917311166639',
  phoneDisplay: '+91 7311166639',
  whatsappNumber: '917311166639',
  email: 'puneetautogas@gmail.com',
  workingHours: 'Mon – Sun: 9:30 AM – 8:00 PM',
  aboutShort:
    'Where quality meets affordability. Founded in 1998 (Regd. 2004) by Mr. R.S. Jaiswal (Puneet), serving Lucknow with RTO & PESO-approved CNG/LPG fitment, hydrotesting, Odysse/Tez/Mayuri EVs, branded tyres, car accessories & Exide batteries.',
  headOfficeAddress:
    'Plot No. 18, Batha Sabauli, Vinayak Puram, Behind Vin Palace, Vikas Nagar, Ring Road, Lucknow, Uttar Pradesh 226022',
  registeredOfficeAddress:
    'H.No. 5A, Vinayak Puram, Sector-12, Vikas Nagar, Lucknow, Uttar Pradesh',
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
    { label: 'About Group', path: '/about' },
    { label: 'Services & Products', path: '/services' },
    { label: 'Branches', path: '/branches' },
    { label: 'Team', path: '/team' },
    { label: 'Gallery & Before/After', path: '/gallery' },
    { label: 'Notices & Docs', path: '/notices-docs' },
    { label: 'Blogs', path: '/blogs' },
  ],
  hero: {
    badge: 'Estd. 1998 • Regd. 2004 • 28+ Years Legacy in Lucknow',
    headline: "Lucknow's Complete CNG, Hydrotesting, EV, Tyre & Battery Hub",
    subheadline:
      'Part of Puneet — The Group of Companies. RTO & PESO-approved Sequential CNG conversion kits, 3-year cylinder hydrotesting, Odysse & Tez/Mayuri EVs, The Puneet Car Designer, CEAT/Apollo/Yokohama tyres, and Exide batteries & solar across 6 Lucknow locations.',
    primaryCta: { label: 'Book CNG / Service', path: '/contact' },
    secondaryCta: { label: 'WhatsApp Us' },
    image: '/images/hero/hero-cng-ev-hub.svg',
    highlights: [
      'RTO & PESO Approved Since 2004',
      'Trusted by CMS, TATA, OLA & Ford',
      '7 Verified Google Business Hubs',
      'Authorized EV, Tyre & Exide Dealer',
    ],
  },
  milestones: [
    { value: 28, suffix: '+', label: 'Years Legacy (Since 1998)' },
    { value: 6, suffix: '', label: 'Active Lucknow Branches' },
    { value: 100, suffix: '+', label: 'Team & Technicians' },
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
