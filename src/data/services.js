import {
  ChefHat,
  DoorOpen,
  Tv,
  LayoutPanelTop,
  Building2,
  Layers,
} from 'lucide-react'

// Each service powers both the Services grid and its detail modal.
export const services = [
  {
    id: 'kitchens',
    icon: ChefHat,
    title: 'Made-to-Measure Kitchens',
    short: 'Modern bespoke kitchens designed around your lifestyle.',
    description:
      'Every QuickFit kitchen is engineered around the way you cook, host and live. From handleless contemporary designs to timeless in-frame shaker styles, we manage the full journey — design, supply and precision installation — for a kitchen that is as functional as it is beautiful.',
    features: [
      'Bespoke cabinetry & clever storage',
      'Quartz, granite & solid-surface worktops',
      'Integrated premium appliances',
      'Soft-close mechanisms as standard',
    ],
    image:
      'https://images.unsplash.com/photo-1556909212-d5b604d0c90d?auto=format&fit=crop&w=1200&q=80',
    timeline: '3 – 6 weeks',
    priceFrom: '£6,000',
  },
  {
    id: 'wardrobes',
    icon: DoorOpen,
    title: 'Bedroom Wardrobes',
    short:
      'Custom sliding, hinged, and walk-in wardrobes with intelligent storage solutions.',
    description:
      'Reclaim your space with fitted wardrobes tailored to the exact dimensions of your room. Sliding, hinged or full walk-in dressing rooms — each finished with soft interior lighting, pull-out rails and dedicated storage for everything you own.',
    features: [
      'Sliding, hinged & walk-in options',
      'Made-to-measure interiors',
      'Integrated LED lighting',
      'Mirror & glass finishes',
    ],
    image:
      'https://images.unsplash.com/photo-1558997519-83ea9252edf8?auto=format&fit=crop&w=1200&q=80',
    timeline: '2 – 4 weeks',
    priceFrom: '£2,500',
  },
  {
    id: 'media-walls',
    icon: Tv,
    title: 'Media Walls',
    short:
      'Luxury entertainment walls featuring integrated fireplaces, shelving, and LED lighting.',
    description:
      'Transform your living room into a statement space with a bespoke media wall. We integrate electric fireplaces, floating shelves, ambient LED strips and concealed cable management to create a clean, cinematic centrepiece.',
    features: [
      'Integrated electric fireplaces',
      'Ambient & RGB LED lighting',
      'Concealed cable management',
      'Floating shelves & display niches',
    ],
    image:
      'https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&w=1200&q=80',
    timeline: '1 – 3 weeks',
    priceFrom: '£1,800',
  },
  {
    id: 'feature-walls',
    icon: LayoutPanelTop,
    title: 'Feature Walls',
    short: 'Stylish decorative feature walls that elevate any living space.',
    description:
      'A single, thoughtfully crafted feature wall can redefine a whole room. From slatted timber and fluted panelling to textured plaster and statement finishes, we design accent walls that add depth, warmth and character.',
    features: [
      'Slatted & fluted timber panelling',
      'Textured & Venetian plaster',
      'Panel moulding & wainscoting',
      'Accent lighting integration',
    ],
    image:
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80',
    timeline: '3 – 7 days',
    priceFrom: '£900',
  },
  {
    id: 'reception-areas',
    icon: Building2,
    title: 'Reception Areas',
    short:
      'Professional commercial reception spaces designed for modern businesses.',
    description:
      'First impressions matter. We design and fit striking commercial reception areas — bespoke desks, branded feature walls, durable flooring and considered lighting — that reflect your brand and welcome every client with confidence.',
    features: [
      'Bespoke reception desks',
      'Branded feature walls & signage',
      'Commercial-grade materials',
      'Out-of-hours installation available',
    ],
    image:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
    timeline: '2 – 5 weeks',
    priceFrom: '£8,000',
  },
  {
    id: 'flooring',
    icon: Layers,
    title: 'Flooring',
    short: 'Premium laminate, hardwood, and vinyl flooring installation.',
    description:
      'The perfect finish underfoot. Our flooring specialists supply and install premium laminate, engineered hardwood and luxury vinyl tile with immaculate levelling, edging and finishing for a flawless, long-lasting result.',
    features: [
      'Engineered & solid hardwood',
      'Luxury vinyl tile (LVT)',
      'Premium laminate ranges',
      'Subfloor levelling & prep',
    ],
    image:
      'https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1200&q=80',
    timeline: '2 – 5 days',
    priceFrom: '£1,200',
  },
]
