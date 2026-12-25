import { useState } from 'react'
import { ImageOff } from 'lucide-react'

export default function PhotoFrame({
  src,
  alt,
  className = '',
  fit = 'cover',
  objectPosition = 'center top',
}) {
  const [failed, setFailed] = useState(false)
  const fitClass = fit === 'contain' ? 'object-contain' : 'object-cover'

  if (failed) {
    return (
      <div
        className={`flex aspect-[4/5] w-full flex-col items-center justify-center bg-gradient-to-br from-blush via-soft-pink to-ivory px-4 text-center ${className}`}
        role="img"
        aria-label={`${alt}. Photograph coming soon.`}
      >
        <ImageOff className="mb-3 text-rose-gold" size={28} />
        <p className="font-serif text-lg text-deep-rose">A memory waiting to be placed</p>
        <p className="mt-2 text-sm text-ink/70">Add this photo to public{src}</p>
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className={`h-full w-full ${fitClass} ${className}`}
      style={fit === 'cover' ? { objectPosition } : undefined}
    />
  )
}
