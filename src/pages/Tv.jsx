import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { CELEBRITIES, VIDEOS, getCelebrity, getVideo } from '../data/people'
import { productsFor } from '../data/products'
import { Breadcrumbs, SectionHeader, useGender } from '../components/Bits'
import Carousel from '../components/Carousel'
import { PauseIcon, PlayIcon, VolumeIcon } from '../components/Icons'
import ProductCard from '../components/ProductCard'
import VideoTile from '../components/VideoTile'
import NotFound from './NotFound'
import { STORE_NAME_UPPER } from '../data/brand'

const crumbsFor = (gender, ...extra) => [{ label: 'Home', to: `/${gender}` }, { label: gender === 'men' ? 'Men' : 'Women', to: `/${gender}` }, { label: 'TV', to: `/${gender}/tv` }, ...extra]

export function TvIndex() {
  const gender = useGender()
  const [selected, setSelected] = useState([])
  const withVideos = CELEBRITIES.filter(celebrity => VIDEOS.some(video => video.celebritySlug === celebrity.slug))
  const visible = VIDEOS.filter(video => !selected.length || selected.includes(video.celebritySlug))
  const toggle = slug => setSelected(selected.includes(slug) ? selected.filter(item => item !== slug) : [...selected, slug])
  return (
    <div className="tv-page">
      <Breadcrumbs crumbs={crumbsFor(gender).slice(0, -1).concat({ label: 'TV' })} />
      <div className="container listing-layout">
        <aside className="filter-sidebar">
          <section className="facet">
            <h3>Celebrity</h3>
            <button type="button" className="facet-clear" onClick={() => setSelected([])}>Clear All</button>
            <ul className="facet-options">
              {withVideos.map(celebrity => (
                <li key={celebrity.slug}><label>
                  <input type="checkbox" checked={selected.includes(celebrity.slug)} onChange={() => toggle(celebrity.slug)} />
                  <span className="facet-label">{celebrity.name}</span>
                  <span className="facet-count">{VIDEOS.filter(video => video.celebritySlug === celebrity.slug).length}</span>
                </label></li>
              ))}
            </ul>
          </section>
        </aside>
        <div className="video-grid">{visible.map(video => <VideoTile key={video.slug} video={video} />)}</div>
      </div>
    </div>
  )
}

function MockPlayer({ video, celebrityName }) {
  const totalSeconds = video.duration.split(':').reduce((minutes, seconds) => Number(minutes) * 60 + Number(seconds))
  const [elapsed, setElapsed] = useState(0)
  const [isPlaying, setPlaying] = useState(true)
  useEffect(() => {
    if (!isPlaying) return undefined
    const timer = setInterval(() => setElapsed(seconds => (seconds + 1) % totalSeconds), 1000)
    return () => clearInterval(timer)
  }, [isPlaying, totalSeconds])
  const clock = seconds => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`
  const seek = event => {
    const bounds = event.currentTarget.getBoundingClientRect()
    setElapsed(Math.floor(((event.clientX - bounds.left) / bounds.width) * totalSeconds))
  }
  return (
    <div className="mock-player" style={{ background: video.color }}>
      <div className="player-title">{video.title} | {STORE_NAME_UPPER} X {celebrityName}</div>
      <button type="button" className="player-toggle" onClick={() => setPlaying(!isPlaying)} aria-label={isPlaying ? 'Pause' : 'Play'}>
        {isPlaying ? <PauseIcon size={34} /> : <PlayIcon size={34} />}
      </button>
      <div className="player-controls">
        <span>{clock(elapsed)} / {video.duration}</span>
        <div className="player-progress" onClick={seek} role="slider" aria-valuenow={elapsed} aria-valuemax={totalSeconds} tabIndex={0}>
          <span style={{ width: `${(elapsed / totalSeconds) * 100}%` }} />
        </div>
        <VolumeIcon size={20} />
      </div>
    </div>
  )
}

export function TvVideo() {
  const gender = useGender()
  const video = getVideo(useParams().slug)
  if (!video) return <NotFound />
  const celebrity = getCelebrity(video.celebritySlug)
  const featured = productsFor(gender).filter(product => product.celebritySlugs.includes(video.celebritySlug)).slice(0, 12)
  return (
    <div className="tv-video-page">
      <Breadcrumbs crumbs={crumbsFor(gender, { label: video.title })} />
      <div className="container">
        <MockPlayer key={video.slug} video={video} celebrityName={celebrity?.name} />
        {featured.length > 0 && (
          <section className="home-section">
            <SectionHeader title="SHOP THE LOOK" to={`/${gender}/celebrity/${video.celebritySlug}`} />
            <Carousel perView={5}>{featured.map(product => <ProductCard key={product.id} product={product} compact />)}</Carousel>
          </section>
        )}
        <section className="home-section">
          <SectionHeader title="MORE VIDEOS" to={`/${gender}/tv`} />
          <Carousel perView={4}>{VIDEOS.filter(other => other.slug !== video.slug).map(other => <VideoTile key={other.slug} video={other} />)}</Carousel>
        </section>
      </div>
    </div>
  )
}
