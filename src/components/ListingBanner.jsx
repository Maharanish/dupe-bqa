import { useState } from 'react'
import { ChevronLeft, ChevronRight } from './Icons'

const slidesFor = scope => {
  if (scope.banner === 'korea') return [{ title: 'KOREA TOWN', subtitle: 'Glass-skin rituals from Seoul', theme: 'sky' }, { title: 'K-BEAUTY SETS', subtitle: 'Mini kits to try it all', theme: 'rose' }]
  if (scope.celebrity) return [{ title: 'GLOW & GO', subtitle: `Picked by ${scope.celebrity.name}`, theme: 'blush' }, { title: 'NEW IN', subtitle: 'Fresh favourites this week', theme: 'sand' }]
  if (scope.brand) return [{ title: scope.brand.name.toUpperCase(), subtitle: 'Discover the full range', theme: 'olive' }]
  return []
}

// Banner slider shown above the grid on brand, celebrity and Korea Town pages.
export default function ListingBanner({ scope }) {
  const slides = slidesFor(scope)
  const [activeIndex, setActiveIndex] = useState(0)
  if (!slides.length) return null
  const slide = slides[activeIndex]
  const step = direction => setActiveIndex((activeIndex + direction + slides.length) % slides.length)
  return (
    <div className={`listing-banner hero--${slide.theme}`}>
      {slides.length > 1 && <button type="button" className="banner-arrow banner-arrow--prev" onClick={() => step(-1)} aria-label="Previous"><ChevronLeft /></button>}
      <div><h2>{slide.title}</h2><p>{slide.subtitle}</p></div>
      {slides.length > 1 && <button type="button" className="banner-arrow banner-arrow--next" onClick={() => step(1)} aria-label="Next"><ChevronRight /></button>}
    </div>
  )
}
