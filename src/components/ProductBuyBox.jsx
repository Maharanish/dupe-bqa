import { useState } from 'react'
import { Link } from 'react-router-dom'
import { getBrand } from '../data/brands'
import { useStore } from '../lib/store'
import { PriceBlock, QuantityStepper, Stars, useGender } from './Bits'
import { HeartIcon, ShareIcon } from './Icons'

// Shared by the product page and the quick-view modal.
export default function ProductBuyBox({ product, shadeName, onShadeChange, showBrand = true }) {
  const gender = useGender()
  const { addToCart, toggleWishlist, isWishlisted, notify } = useStore()
  const [quantity, setQuantity] = useState(1)
  const brand = getBrand(product.brandSlug)

  const share = async () => {
    try {
      await navigator.clipboard.writeText(window.location.origin + `/${gender}/p/${product.slug}`)
      notify('Link copied')
    } catch { notify('Copy the link from the address bar') }
  }

  return (
    <div className="buy-box">
      <h1 className="buy-box-title">{product.name}</h1>
      <div className="buy-box-price"><PriceBlock product={product} large /></div>
      {showBrand && brand && (
        <div className="buy-box-brand">Brand <Link to={`/${gender}/brand/${brand.slug}`}>{brand.name}</Link></div>
      )}
      {showBrand && <div className="buy-box-rating"><Stars rating={product.rating} /> <span>{product.reviewCount} Reviews</span></div>}
      {product.includes.length > 0 && (
        <div className="buy-box-includes"><p>Includes:</p><ul>{product.includes.map(item => <li key={item}>- {item}</li>)}</ul></div>
      )}
      {product.shades && (
        <div className="shade-picker">
          <p>Color: <strong>{shadeName}</strong></p>
          <div className="shade-swatches">
            {product.shades.map(shade => (
              <button key={shade.name} type="button" title={shade.name} aria-label={shade.name} style={{ background: shade.hex }}
                className={shade.name === shadeName ? 'swatch is-active' : 'swatch'} onClick={() => onShadeChange(shade.name)} />
            ))}
          </div>
        </div>
      )}
      <p className="buy-box-label">Quantity:</p>
      <QuantityStepper value={quantity} onChange={setQuantity} />
      <div className="buy-box-actions">
        <button type="button" className="btn-black" onClick={() => addToCart(product, { quantity, shadeName })}>Buy Now</button>
        <button type="button" className="icon-button" onClick={() => toggleWishlist(product.id)} aria-label="Wishlist">
          <HeartIcon size={24} filled={isWishlisted(product.id)} />
        </button>
        <button type="button" className="icon-button" onClick={share} aria-label="Share"><ShareIcon size={22} /></button>
      </div>
    </div>
  )
}
