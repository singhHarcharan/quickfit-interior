// Central source of truth for company / brand information.
export const COMPANY = {
  name: 'QuickFit Kitchen & Bedroom Limited',
  shortName: 'QuickFit',
  owner: 'Gagandeep Singh',
  industry: 'Construction & Interior Fit-Out',
  tagline: 'Bespoke Interiors, Expertly Fitted',
  companyNumber: '17209161',
  operatingArea: 'United Kingdom',
  address: {
    line1: '32 Boultwood Road',
    line2: 'Beckton',
    city: 'London',
    postcode: 'E6 5QQ',
    country: 'United Kingdom',
    full: '32 Boultwood Road, Beckton, London E6 5QQ',
  },
  phone: '+44 7477 169447',
  phoneHref: 'tel:+447477169447',
  email: 'quickfit63@gmail.com',
  emailHref: 'mailto:quickfit63@gmail.com',
  instagram: 'https://instagram.com/quickfit_interiors',
  instagramHandle: '@quickfit_interiors',
  hours: [
    { day: 'Monday – Friday', time: '8:00 AM – 6:00 PM' },
    { day: 'Saturday', time: '9:00 AM – 4:00 PM' },
    { day: 'Sunday', time: 'By Appointment' },
  ],
  // Beckton, London coordinates for map embed
  geo: { lat: 51.5122, lng: 0.0611 },
  mapEmbed:
    'https://www.google.com/maps?q=32+Boultwood+Road,+Beckton,+London+E6+5QQ&output=embed',
  url: 'https://www.quickfitinteriors.co.uk',
}

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
]

export const SERVICE_OPTIONS = [
  'Made-to-Measure Kitchens',
  'Bedroom Wardrobes',
  'Media Walls',
  'Feature Walls',
  'Reception Areas',
  'Flooring',
  'Full Home Renovation',
  'Other / Not Sure',
]

export const BUDGET_OPTIONS = [
  'Under £5,000',
  '£5,000 – £10,000',
  '£10,000 – £25,000',
  '£25,000 – £50,000',
  '£50,000+',
]
