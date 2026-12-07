import { Link } from 'react-router-dom'
import { useGender } from './Bits'

export default function CelebrityTile({ celebrity }) {
  const gender = useGender()
  return (
    <Link to={`/${gender}/celebrity/${celebrity.slug}`} className="celebrity-tile">
      {celebrity.style === 'logo' ? (
        <span className="celebrity-art celebrity-art--logo"><span>{celebrity.name.toUpperCase()}</span></span>
      ) : (
        <span className="celebrity-art" style={{ '--tone': celebrity.tone }}>
          <svg viewBox="0 0 100 120" aria-hidden="true">
            <circle cx="50" cy="44" r="22" fill="rgba(0,0,0,.18)" />
            <path d="M12 120c2-26 18-40 38-40s36 14 38 40Z" fill="rgba(0,0,0,.18)" />
          </svg>
          <span className="celebrity-initials">{celebrity.initials}</span>
        </span>
      )}
      <span className="celebrity-name">{celebrity.name}</span>
    </Link>
  )
}
