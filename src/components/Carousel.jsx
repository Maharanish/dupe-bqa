import { useRef } from 'react'
import { ChevronLeft, ChevronRight } from './Icons'

// Horizontal scroller with arrow buttons; the item width comes from CSS (--per-view).
export default function Carousel({ children, perView = 4, className = '' }) {
  const trackRef = useRef(null)
  const scrollByPage = direction => {
    const track = trackRef.current
    track?.scrollBy({ left: direction * track.clientWidth, behavior: 'smooth' })
  }
  return (
    <div className={`carousel ${className}`} style={{ '--per-view': perView }}>
      <button type="button" className="carousel-arrow carousel-arrow--prev" onClick={() => scrollByPage(-1)} aria-label="Previous">
        <ChevronLeft size={26} />
      </button>
      <div className="carousel-track" ref={trackRef}>{children}</div>
      <button type="button" className="carousel-arrow carousel-arrow--next" onClick={() => scrollByPage(1)} aria-label="Next">
        <ChevronRight size={26} />
      </button>
    </div>
  )
}
