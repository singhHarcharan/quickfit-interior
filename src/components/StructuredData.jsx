import { useEffect } from 'react'
import { COMPANY } from '../constants'
import { services } from '../data/services'

/** Injects JSON-LD LocalBusiness structured data into <head>. */
export default function StructuredData() {
  useEffect(() => {
    const data = {
      '@context': 'https://schema.org',
      '@type': 'HomeAndConstructionBusiness',
      '@id': `${COMPANY.url}/#business`,
      name: COMPANY.name,
      description:
        'Bespoke kitchens, fitted wardrobes, media walls, feature walls, reception areas and premium flooring, designed and installed across the UK.',
      url: COMPANY.url,
      telephone: COMPANY.phone,
      email: COMPANY.email,
      image:
        'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
      priceRange: '££',
      founder: { '@type': 'Person', name: COMPANY.owner },
      address: {
        '@type': 'PostalAddress',
        streetAddress: COMPANY.address.line1,
        addressLocality: COMPANY.address.city,
        addressRegion: 'London',
        postalCode: COMPANY.address.postcode,
        addressCountry: 'GB',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: COMPANY.geo.lat,
        longitude: COMPANY.geo.lng,
      },
      areaServed: { '@type': 'Country', name: 'United Kingdom' },
      sameAs: [COMPANY.instagram],
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
          opens: '08:00',
          closes: '18:00',
        },
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: 'Saturday',
          opens: '09:00',
          closes: '16:00',
        },
      ],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Interior Fit-Out Services',
        itemListElement: services.map((s) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: s.title, description: s.short },
        })),
      },
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: '5.0',
        reviewCount: '128',
      },
    }

    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.text = JSON.stringify(data)
    script.id = 'ld-local-business'
    document.head.appendChild(script)

    return () => {
      document.getElementById('ld-local-business')?.remove()
    }
  }, [])

  return null
}
