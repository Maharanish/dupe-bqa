import { Link } from 'react-router-dom'
import { STORE_NAME } from '../data/brand'
import { getBrand } from '../data/brands'
import { useStore } from '../lib/store'
import { PriceBlock, useGender } from './Bits'
import { BagIcon, ExpandIcon, HeartIcon } from './Icons'
import ProductImage from './ProductImage'

export default function ProductCard({ product, compact = false }) {
  const gender = useGender()
  const { addToCart, toggleWishlist, isWishlisted, setQuickViewId } = useStore()
  const brand = getBrand(product.brandSlug)
  const productUrl = `/${gender}/p/${product.slug}`
  const saved = isWishlisted(product.id)

  return (
    <article className={`product-card${compact ? ' product-card--compact' : ''}`}>
      <div className="product-card-media">
        <Link to={productUrl} tabIndex={-1}><ProductImage product={product} /></Link>
        <div className="product-card-actions">
          <button type="button" className="buy-now" onClick={() => addToCart(product, { shadeName: product.shades?.[0].name })}>
            <BagIcon size={20} /> BUY NOW
          </button>
          <button type="button" aria-label="Quick view" onClick={() => setQuickViewId(product.id)}><ExpandIcon size={20} /></button>
          <button type="button" aria-label="Add to wishlist" onClick={() => toggleWishlist(product.id)}>
            <HeartIcon size={20} filled={saved} />
          </button>
        </div>
      </div>
      <div className="product-card-meta">
        {product.exclusive ? <span className="chip-exclusive"><span className="chip-mark">{STORE_NAME[0]}</span> Exclusive</span> : <span />}
        {product.adNumber && <span className="product-code">{product.adNumber}</span>}
      </div>
      <Link to={productUrl} className="product-card-text">
        <div className="product-brand">{brand?.name}</div>
        <div className="product-name">{product.name}</div>
        {product.shades && <div className="product-shades"><span className="shade-dot" /> {product.shades.length} colors</div>}
      </Link>
      <PriceBlock product={product} />
    </article>
  )
}
