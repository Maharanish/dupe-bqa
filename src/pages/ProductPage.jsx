import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { getBrand } from '../data/brands'
import { categoryUrl, findCategoryPath } from '../data/catalog'
import { PRODUCTS, getProduct } from '../data/products'
import { Breadcrumbs, SectionHeader, Stars, useGender } from '../components/Bits'
import Carousel from '../components/Carousel'
import ProductBuyBox from '../components/ProductBuyBox'
import ProductCard from '../components/ProductCard'
import ProductImage from '../components/ProductImage'
import { seededRandom, pick } from '../lib/util'
import NotFound from './NotFound'

const REVIEWERS = ['Danah', 'Aisha', 'Fatima', 'Laila', 'Noor', 'Maryam', 'Hessa', 'Sara']
const REVIEW_LINES = ['Lovely texture, will buy again.', 'Exactly as described and arrived quickly.', 'The shade is beautiful on my skin.',
  'Lasts all day, highly recommend!', 'Nice packaging, great as a gift.', 'Good value for the price.']

function reviewsFor(product) {
  const random = seededRandom(product.slug)
  return Array.from({ length: Math.min(product.reviewCount, 5) }, (_, index) => ({
    id: index, name: pick(random, REVIEWERS), text: pick(random, REVIEW_LINES), rating: random() < 0.8 ? 5 : 4,
    date: `September ${1 + Math.floor(random() * 28)}, 2026`,
  }))
}

function Gallery({ product, shadeHex }) {
  const [activeView, setActiveView] = useState(0)
  const views = [0, 1, 2]
  return (
    <div className="gallery">
      <div className="gallery-thumbs">
        {views.map(view => (
          <button key={view} type="button" className={view === activeView ? 'is-active' : undefined} onClick={() => setActiveView(view)} aria-label={`View ${view + 1}`}>
            <ProductImage product={product} shadeHex={shadeHex} variant={view} />
          </button>
        ))}
      </div>
      <div className="gallery-main"><ProductImage product={product} shadeHex={shadeHex} variant={activeView} /></div>
    </div>
  )
}

export default function ProductPage() {
  const gender = useGender()
  const { slug } = useParams()
  const product = getProduct(slug)
  const [shadeName, setShadeName] = useState(product?.shades?.[0].name ?? null)
  if (!product) return <NotFound />

  const brand = getBrand(product.brandSlug)
  const { category, sub, leaf } = findCategoryPath(product.genders[0], product.categorySlug, product.subSlug, product.leafSlug)
  const trail = [category, sub, leaf].filter(Boolean)
  const crumbs = [{ label: 'Home', to: `/${gender}` }, { label: gender === 'men' ? 'Men' : 'Women', to: `/${gender}` },
    ...trail.map((node, depth) => ({ label: node.name, to: categoryUrl(gender, ...trail.slice(0, depth + 1).map(item => item.slug)) }))]
  const related = PRODUCTS.filter(other => !other.hidden && other.id !== product.id && other.subSlug === product.subSlug && other.categorySlug === product.categorySlug).slice(0, 12)
  const shadeHex = product.shades?.find(shade => shade.name === shadeName)?.hex
  const reviews = reviewsFor(product)

  return (
    <div className="product-page">
      <Breadcrumbs crumbs={crumbs} />
      <div className="container product-top">
        <Gallery product={product} shadeHex={shadeHex} />
        <ProductBuyBox product={product} shadeName={shadeName} onShadeChange={setShadeName} />
      </div>
      <div className="container product-details">
        <h3>Description:</h3>
        <p>{product.name} by {brand?.name}. A {(leaf ?? sub)?.name.toLowerCase()} pick from our {category?.name} edit.</p>
        <ul>
          <li>- Lightweight, comfortable formula for everyday use</li>
          <li>- Suitable for gifting and travel</li>
          {product.isSet && <li>- Contains {product.pieces} pieces</li>}
        </ul>
        <h3>How to Use:</h3>
        <ul><li>- Apply as needed on clean skin or hair</li><li>- Store in a cool, dry place</li></ul>
        <h3>Specifications:</h3>
        <p>SKU : {product.sku}</p>
      </div>
      {related.length > 0 && (
        <section className="container home-section">
          <SectionHeader title="ITEMS BOUGHT TOGETHER" />
          <Carousel perView={5}>{related.map(item => <ProductCard key={item.id} product={item} compact />)}</Carousel>
        </section>
      )}
      <section className="container reviews">
        <SectionHeader title={`REVIEWS (${product.reviewCount})`} />
        {!reviews.length && <p className="muted">No reviews yet.</p>}
        {reviews.map(review => (
          <div key={review.id} className="review">
            <div><strong>{review.text}</strong><p>{review.name} - {review.date}</p></div>
            <Stars rating={review.rating} size={20} />
          </div>
        ))}
      </section>
    </div>
  )
}
