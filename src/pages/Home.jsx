import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { BRANDS } from '../data/brands'
import { HERO_SLIDES, PROMO_BANNERS } from '../data/banners'
import { CELEBRITIES, VIDEOS } from '../data/people'
import { productsFor } from '../data/products'
import { SectionHeader, useGender } from '../components/Bits'
import BrandLogo from '../components/BrandLogo'
import Carousel from '../components/Carousel'
import CelebrityTile from '../components/CelebrityTile'
import ProductCard from '../components/ProductCard'
import VideoTile from '../components/VideoTile'
import { STORE_NAME_UPPER } from '../data/brand'

function HeroSlider({ gender }) {
  const slides = HERO_SLIDES[gender]
  const [activeIndex, setActiveIndex] = useState(0)
  useEffect(() => {
    const timer = setInterval(() => setActiveIndex(index => (index + 1) % slides.length), 5000)
    return () => clearInterval(timer)
  }, [slides.length])
  const slide = slides[activeIndex % slides.length]
  return (
    <section className={`hero hero--${slide.theme}`}>
      <div className="hero-copy">
        <span className="hero-eyebrow">{slide.eyebrow}</span>
        <h1>{slide.title}</h1>
        <p>{slide.subtitle}</p>
        <Link to={`/${gender}/${slide.to}`} className="hero-cta">SHOP NOW</Link>
      </div>
      <div className="hero-art" aria-hidden="true"><span /><span /><span /></div>
      <div className="hero-dots">
        {slides.map((item, index) => (
          <button key={item.title} type="button" aria-label={`Slide ${index + 1}`}
            className={index === activeIndex ? 'is-active' : undefined} onClick={() => setActiveIndex(index)} />
        ))}
      </div>
    </section>
  )
}

const PromoBanner = ({ banner, gender }) => (
  <Link to={`/${gender}/${banner.to}`} className={`promo-banner promo--${banner.theme}`}>
    <div><h3>{banner.title}</h3><p>{banner.subtitle}</p><span className="promo-cta">{banner.cta}</span></div>
  </Link>
)

const ProductRow = ({ title, to, products }) => products.length > 0 && (
  <section className="home-section container">
    <SectionHeader title={title} to={to} />
    <Carousel perView={5}>{products.map(product => <ProductCard key={product.id} product={product} compact />)}</Carousel>
  </section>
)

export default function Home() {
  const gender = useGender()
  const products = productsFor(gender)
  const byPopularity = [...products].sort((first, second) => second.popularity - first.popularity)
  const [firstPromo, secondPromo, thirdPromo, fourthPromo] = PROMO_BANNERS

  return (
    <div className="home">
      <HeroSlider key={gender} gender={gender} />
      <section className="home-section container">
        <SectionHeader title="CELEBRITIES" to={`/${gender}/celebrities`} />
        <Carousel perView={4}>{CELEBRITIES.map(celebrity => <CelebrityTile key={celebrity.slug} celebrity={celebrity} />)}</Carousel>
      </section>
      <ProductRow title={`${STORE_NAME_UPPER} EXCLUSIVE`} to={`/${gender}/exclusive`} products={byPopularity.filter(product => product.exclusive).slice(0, 15)} />
      <div className="container promo-stack">
        <PromoBanner banner={firstPromo} gender={gender} />
        <PromoBanner banner={secondPromo} gender={gender} />
      </div>
      <ProductRow title="SETS & MINI KITS" to={`/${gender}/sets-mini-kits`} products={byPopularity.filter(product => product.isSet).slice(0, 15)} />
      <div className="container promo-stack"><PromoBanner banner={thirdPromo} gender={gender} /></div>
      <section className="home-section container">
        <SectionHeader title="EXCLUSIVE BRANDS" to={`/${gender}/brands`} />
        <Carousel perView={5} className="brand-carousel">
          {BRANDS.filter(brand => brand.featured).map(brand => (
            <Link key={brand.slug} to={`/${gender}/brand/${brand.slug}`} className="brand-carousel-item"><BrandLogo brand={brand} /></Link>
          ))}
        </Carousel>
      </section>
      <div className="container promo-stack"><PromoBanner banner={fourthPromo} gender={gender} /></div>
      <ProductRow title="KOREA TOWN" to={`/${gender}/c/korea-town`} products={byPopularity.filter(product => product.categorySlug === 'korea-town').slice(0, 15)} />
      <section className="home-section container">
        <SectionHeader title={`${STORE_NAME_UPPER} TV`} to={`/${gender}/tv`} />
        <Carousel perView={4}>{VIDEOS.map(video => <VideoTile key={video.slug} video={video} />)}</Carousel>
      </section>
      <ProductRow title="NEW ARRIVALS" products={[...products].reverse().slice(0, 15)} />
    </div>
  )
}
