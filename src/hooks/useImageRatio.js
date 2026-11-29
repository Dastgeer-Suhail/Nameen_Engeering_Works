import { useState } from 'react'

/**
 * Reads a banner image's real width/height ratio once it loads, and exposes it as the
 * CSS variable --hero-ratio so the banner can be sized to show the whole photo
 * (see src/hero-fit.css). `fallback` is used until the image has loaded.
 *
 * Usage:
 *   const [ratioStyle, onImgLoad] = useImageRatio(2)
 *   <section className="hero-fit" style={ratioStyle}>
 *     <img onLoad={onImgLoad} ... />
 */
export default function useImageRatio(fallback = 16 / 9) {
  const [ratio, setRatio] = useState(fallback)

  const onLoad = (e) => {
    const { naturalWidth, naturalHeight } = e.currentTarget
    if (naturalWidth && naturalHeight) setRatio(naturalWidth / naturalHeight)
  }

  return [{ '--hero-ratio': ratio }, onLoad]
}
