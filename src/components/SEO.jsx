import { useEffect } from 'react'
import { COMPANY } from '../constants'

/**
 * Lightweight, dependency-free SEO manager.
 * Imperatively syncs <title>, meta, Open Graph, Twitter and canonical tags
 * for the current route. (A drop-in alternative to react-helmet.)
 */
function upsertMeta(attr, key, content) {
  if (!content) return
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function upsertLink(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"]`)
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

export default function SEO({
  title,
  description,
  path = '/',
  image = 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
}) {
  const fullTitle = title
    ? `${title} | ${COMPANY.shortName}`
    : `${COMPANY.name} | Bespoke Kitchens, Wardrobes & Interiors`
  const url = `${COMPANY.url}${path}`

  useEffect(() => {
    document.title = fullTitle

    upsertMeta('name', 'description', description)
    upsertLink('canonical', url)

    // Open Graph
    upsertMeta('property', 'og:title', fullTitle)
    upsertMeta('property', 'og:description', description)
    upsertMeta('property', 'og:type', 'website')
    upsertMeta('property', 'og:url', url)
    upsertMeta('property', 'og:image', image)
    upsertMeta('property', 'og:site_name', COMPANY.name)

    // Twitter
    upsertMeta('name', 'twitter:card', 'summary_large_image')
    upsertMeta('name', 'twitter:title', fullTitle)
    upsertMeta('name', 'twitter:description', description)
    upsertMeta('name', 'twitter:image', image)
  }, [fullTitle, description, url, image])

  return null
}
