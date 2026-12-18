export const branchFilterOptions = [
  { id: 'all', label: 'All Branches' },
  { id: 'cng', label: 'CNG & Hydrotesting' },
  { id: 'ev', label: 'EV Showroom' },
  { id: 'tyres', label: 'Tyres' },
  { id: 'batteries', label: 'Batteries' },
];

export const branches = [
  {
    id: 'head-office-ring-road',
    name: 'Puneet Auto Gas Pvt. Ltd. (Head Office – Ring Road)',
    shortName: 'Head Office – Ring Road',
    badge: 'Head Office',
    address: 'Plot No. 18, Batha Sabauli, Vinayak Puram, Behind Vin Palace, Vikas Nagar, Ring Road, Lucknow 226022',
    googleProfileTag: 'Verified Google Profiles: Puneet Auto Gas Pvt Ltd & Puneet Tyres & Battery Company (Code: 7995)',
    servicesSummary: 'CNG Kit Installation, Cylinder Hydrotesting, Tyres & Batteries',
    whatTheyDo: ['CNG Kit Fitment', 'Hydrotesting', 'Tyres', 'Batteries'],
    categories: ['cng', 'tyres', 'batteries'],
    primaryPhone: '9415548729',
    image: '/images/branches/head-office-ring-road.svg',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Puneet+Auto+Gas+18+Batha+Sabauli+Vinayak+Puram+Ring+Road+Lucknow',
    contacts: [
      { name: 'Laxmi Shankar', phone: '9415548729', department: 'CNG & Hydrotesting' },
      { name: 'Dhruv Surri', phone: '9118444035', department: 'Tyre / Battery' },
    ],
  },
  {
    id: 'ev-showroom-ring-road',
    name: 'Puneet Auto Gas Pvt. Ltd. (EV Showroom – Ring Road)',
    shortName: 'EV Showroom – Ring Road',
    badge: 'EV Showroom',
    address: 'Near Vin Palace, Beside Hotel Park Inn, Ring Road, Lucknow 226022',
    googleProfileTag: 'Verified Google Profiles: Puneet Auto Gas - EV (7316), Pearl In Potential Energy (5490), The Puneet Car Designer (3067)',
    servicesSummary: 'Electric Vehicles & E-Rickshaw Sales (Odysse Scooty, Tez, Mayuri) & Car Designer Accessories',
    whatTheyDo: ['Odysse Electric Scooty', 'Tez E-Rickshaw / Loader', 'Mayuri Grand E-Cart', 'The Puneet Car Designer'],
    categories: ['ev'],
    primaryPhone: '9118444053',
    image: '/images/branches/ev-showroom-ring-road.svg',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Near+Vin+Palace+Beside+Hotel+Park+Inn+Ring+Road+Lucknow',
    contacts: [
      { name: 'Vikas Kumar', phone: '9118444053', department: 'Odysse Scooty / Tez / Mayuri' },
    ],
  },
  {
    id: 'gomtinagar',
    name: 'Puneet Tyre & Battery Co. (Gomtinagar)',
    shortName: 'Gomtinagar Branch',
    badge: 'Tyre & Battery Hub',
    address: 'All-Shop No-1, B-1/55 Vineet Khand, Gomtinagar, Lucknow',
    servicesSummary: 'Branded Tyres & Automotive/Inverter Batteries',
    whatTheyDo: ['CEAT / Apollo / Yokohama Tyres', 'Automotive Batteries', 'Inverter Batteries'],
    categories: ['tyres', 'batteries'],
    primaryPhone: '8935085551',
    image: '/images/branches/gomtinagar.svg',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=B-1%2F55+Vineet+Khand+Gomtinagar+Lucknow',
    contacts: [
      { name: 'Sandeep Yadav', phone: '8935085551', department: 'Tyre' },
      { name: 'Pramod', phone: '8935095550', department: 'Battery' },
    ],
  },
  {
    id: 'jankipuram',
    name: 'Puneet Tyre & Battery Co. (Jankipuram)',
    shortName: 'Jankipuram Branch',
    badge: 'Tyre & Battery Hub',
    address:
      '647/217a, Begariya Rd, Near Maurya Bhatta, Gurunanak Marriage Lawn, Jankipuram Garden, Nahar Road, Lucknow 226021',
    googleProfileTag: 'Verified Google Profile: Puneet Tyres & Batteries (Code: 1056)',
    servicesSummary: 'Batteries & Tyres',
    whatTheyDo: ['Exide Automotive & Tubular Batteries', 'Branded Tyres', 'Battery Testing'],
    categories: ['tyres', 'batteries'],
    primaryPhone: '8009127000',
    image: '/images/branches/jankipuram.svg',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Jankipuram+Garden+Nahar+Road+Lucknow',
    contacts: [
      { name: 'Rakesh Yadav', phone: '8009127000', department: 'Battery' },
      { name: 'Rehman', phone: '8935095550', department: 'Tyre' },
    ],
  },
  {
    id: 'raebareli-road',
    name: 'Puneet Tyre & Battery Co. (Raebareli Road)',
    shortName: 'Raebareli Road Branch',
    badge: 'Multi-Service Center',
    address: '283/A Haibatmau Mawaiya, Near Madhurima Sweets, Raebareli Road, Phase 2 (QW2X+MV6), Lucknow 226014',
    googleProfileTag: 'Verified Google Profile: Puneet Auto Gas Pvt Ltd (Code: 5039)',
    servicesSummary: 'Tyres, Batteries & CNG Support',
    whatTheyDo: ['Branded Tyres', 'Batteries & Inverters', 'CNG Fitment Support'],
    categories: ['cng', 'tyres', 'batteries'],
    primaryPhone: '9335255948',
    image: '/images/branches/raebareli-road.svg',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=283+A+Haibatmau+Mawaiya+Raebareli+Road+Lucknow',
    contacts: [
      { name: 'Salil Singh', phone: '9335255948', department: 'Tyre / Battery / CNG' },
    ],
  },
  {
    id: 'madhopur-ward',
    name: 'Puneet Auto Gas Pvt. Ltd. (Madhopur Ward)',
    shortName: 'Madhopur Ward Branch',
    badge: 'Auto Gas & CNG',
    address: '544-D/353/05 CC Ahiran Khera Kanhaiya, Madhopur Ward, Lucknow',
    servicesSummary: 'Auto Gas & CNG Services',
    whatTheyDo: ['Auto & Car CNG Services', 'CNG Diagnostics', 'Compliance Support'],
    categories: ['cng'],
    primaryPhone: '9118894329',
    image: '/images/branches/madhopur-ward.svg',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Ahiran+Khera+Kanhaiya+Madhopur+Ward+Lucknow',
    contacts: [
      { name: 'Pushpendra Yadav', phone: '9118894329', department: 'Auto Gas & CNG' },
    ],
  },
];
