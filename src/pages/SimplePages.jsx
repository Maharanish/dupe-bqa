import { useState } from 'react'
import { Link } from 'react-router-dom'
import { GIFT_CARD_PRODUCTS, getProductById } from '../data/products'
import { Breadcrumbs, useGender } from '../components/Bits'
import ProductCard from '../components/ProductCard'
import ProductImage from '../components/ProductImage'
import { useStore } from '../lib/store'
import { formatKwd } from '../lib/util'

const crumbsFor = (gender, label) => [{ label: 'Home', to: `/${gender}` }, { label: gender === 'men' ? 'Men' : 'Women', to: `/${gender}` }, { label }]

export function Wishlist() {
  const gender = useGender()
  const { wishlist } = useStore()
  const products = wishlist.map(getProductById).filter(Boolean)
  return (
    <div>
      <Breadcrumbs crumbs={crumbsFor(gender, 'Wishlist')} />
      <div className="container">
        <h1 className="listing-title">My Wishlist</h1>
        {products.length
          ? <div className="product-grid product-grid--wide">{products.map(product => <ProductCard key={product.id} product={product} />)}</div>
          : <p className="empty-state">Your wishlist is empty. <Link to={`/${gender}`}>Continue shopping</Link></p>}
      </div>
    </div>
  )
}

export function GiftCard() {
  const gender = useGender()
  const { addToCart } = useStore()
  const [selectedId, setSelectedId] = useState(GIFT_CARD_PRODUCTS[1].id)
  const selected = getProductById(selectedId)
  return (
    <div>
      <Breadcrumbs crumbs={crumbsFor(gender, 'Gift Card')} />
      <div className="container gift-card-page">
        <div className="gift-card-preview"><ProductImage product={selected} /></div>
        <div>
          <h1 className="listing-title">eGift Cards</h1>
          <p className="muted">Choose an amount. Delivered by email in the real store; added to your bag here.</p>
          <div className="gift-amounts">
            {GIFT_CARD_PRODUCTS.map(card => (
              <button key={card.id} type="button" className={card.id === selectedId ? 'is-active' : undefined} onClick={() => setSelectedId(card.id)}>
                {formatKwd(card.price)}
              </button>
            ))}
          </div>
          <button type="button" className="btn-black" onClick={() => addToCart(selected)}>Add to Bag</button>
        </div>
      </div>
    </div>
  )
}

export default function NotFound() {
  return (
    <div className="container empty-state not-found">
      <h1>Page not found</h1>
      <p>The page you are looking for does not exist.</p>
      <Link to="/women" className="btn-black">Back to home</Link>
    </div>
  )
}
