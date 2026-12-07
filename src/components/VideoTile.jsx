import { Link } from 'react-router-dom'
import { getCelebrity } from '../data/people'
import { useGender } from './Bits'
import { PlayIcon } from './Icons'
import { STORE_NAME } from '../data/brand'

export default function VideoTile({ video }) {
  const gender = useGender()
  const celebrity = getCelebrity(video.celebritySlug)
  return (
    <Link to={`/${gender}/tv/${video.slug}`} className="video-tile">
      <span className="video-thumb" style={{ background: video.color }}>
        <span className="video-play"><PlayIcon size={22} /></span>
        <span className="video-duration">{video.duration}</span>
      </span>
      <span className="video-title"><PlayIcon size={12} /> {video.title} | {STORE_NAME} X {celebrity?.name}</span>
    </Link>
  )
}
