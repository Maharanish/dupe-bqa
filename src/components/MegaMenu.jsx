import { useState } from 'react'
import { Link } from 'react-router-dom'
import { categoryUrl } from '../data/catalog'
import { PRODUCTS } from '../data/products'
import ProductImage from './ProductImage'

const representativeOf = (gender, categorySlug, subSlug, leafSlug) =>
  PRODUCTS.find(product => product.genders.includes(gender) && product.categorySlug === categorySlug
    && (!subSlug || product.subSlug === subSlug) && (!leafSlug || product.leafSlug === leafSlug))

const CircleTile = ({ to, label, product, onNavigate }) => (
  <Link to={to} className="mega-tile" onClick={onNavigate}>
    <span className="mega-circle">{product && <ProductImage product={product} />}</span>
    <span className="mega-label">{label}</span>
  </Link>
)

export default function MegaMenu({ category, gender, onNavigate }) {
  const hasTabs = category.children.some(sub => sub.children.length)
  if (!category.children.length) return null
  const [activeSlug, setActiveSlug] = useState(category.children[0]?.slug)
  const activeSub = category.children.find(sub => sub.slug === activeSlug) ?? category.children[0]

  if (!hasTabs) {
    return (
      <div className="mega-panel">
        <div className="mega-tiles">
          {category.children.map(sub => (
            <CircleTile key={sub.slug} to={categoryUrl(gender, category.slug, sub.slug)} label={sub.name}
              product={representativeOf(gender, category.slug, sub.slug)} onNavigate={onNavigate} />
          ))}
        </div>
      </div>
    )
  }

  const tiles = activeSub.children.length ? activeSub.children : [activeSub]
  return (
    <div className="mega-panel">
      <div className="mega-tabs">
        {category.children.map(sub => (
          <Link key={sub.slug} to={categoryUrl(gender, category.slug, sub.slug)} onClick={onNavigate}
            className={sub.slug === activeSub.slug ? 'mega-tab is-active' : 'mega-tab'}
            onMouseEnter={() => setActiveSlug(sub.slug)}>
            {sub.name}
          </Link>
        ))}
      </div>
      <div className="mega-tiles">
        {tiles.map(leaf => {
          const leafSlug = leaf === activeSub ? null : leaf.slug
          return (
            <CircleTile key={leaf.slug} to={categoryUrl(gender, category.slug, activeSub.slug, leafSlug)} label={leaf.name}
              product={representativeOf(gender, category.slug, activeSub.slug, leafSlug)} onNavigate={onNavigate} />
          )
        })}
      </div>
    </div>
  )
}
