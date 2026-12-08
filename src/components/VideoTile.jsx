import { Link } from 'react-router-dom'
import { useGender } from './Bits'
import { PlayCircleIcon } from './Icons'

export default function VideoTile({ video }) {
  const gender = useGender()
  return (
    <Link to={`/${gender}/tv/${video.slug}`} className="video-tile">
      <span className="video-thumb" style={{ '--tone': video.color }}>
        <svg viewBox="0 0 120 90" aria-hidden="true">
          <circle cx="60" cy="38" r="16" fill="rgba(0,0,0,.22)" />
          <path d="M28 90c2-20 15-32 32-32s30 12 32 32Z" fill="rgba(0,0,0,.22)" />
        </svg>
      </span>
      <span className="video-title"><PlayCircleIcon size={22} /> <span>{video.title}</span></span>
    </Link>
  )
}
