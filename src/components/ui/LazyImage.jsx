import { useState } from 'react'
import { cn } from '../../utils'

/**
 * Native lazy-loaded image with a soft blur-up placeholder while loading.
 */
export default function LazyImage({ src, alt, className, imgClassName, ...rest }) {
  const [loaded, setLoaded] = useState(false)

  return (
    <div className={cn('relative overflow-hidden bg-primary/5', className)}>
      {!loaded && (
        <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-primary/5 via-primary/10 to-primary/5" />
      )}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onLoad={() => setLoaded(true)}
        className={cn(
          'h-full w-full object-cover transition-all duration-700 ease-out',
          loaded ? 'scale-100 opacity-100 blur-0' : 'scale-105 opacity-0 blur-md',
          imgClassName
        )}
        {...rest}
      />
    </div>
  )
}
