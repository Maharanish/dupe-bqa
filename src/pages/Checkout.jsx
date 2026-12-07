import { useState } from 'react'
import { Link, Outlet, useNavigate, useParams } from 'react-router-dom'
import { getBrand } from '../data/brands'
import { Logo, QuantityStepper } from '../components/Bits'
import { HeartIcon, TrashIcon } from '../components/Icons'
import { BackToTop, PageLoader } from '../components/Overlays'
import ProductImage from '../components/ProductImage'
import { useStore } from '../lib/store'
import { formatKwd, formatShortKwd } from '../lib/util'
import { STORE_NAME } from '../data/brand'

const COUPONS = { DEMO10: 0.1 }

export function CheckoutLayout() {
  return (
    <div className="checkout-shell">
      <header className="checkout-header"><Logo /></header>
      <main className="checkout-main"><Outlet /></main>
      <footer className="checkout-footer">Copyright © 2026 {STORE_NAME} · Demo project</footer>
      <BackToTop />
      <PageLoader />
    </div>
  )
}

function PriceDetails({ itemCount, subtotal, discountRate, children }) {
  const discount = subtotal * discountRate
  return (
    <aside className="price-details">
      <h2>PRICE DETAILS ({itemCount} ITEMS)</h2>
      <div className="price-row"><span>SUB TOTAL</span><span>{formatShortKwd(subtotal)}</span></div>
      {discount > 0 && <div className="price-row"><span>COUPON DISCOUNT</span><span>- {formatShortKwd(discount)}</span></div>}
      {discount > 0 && <div className="price-row price-row--total"><span>TOTAL</span><span>{formatShortKwd(subtotal - discount)}</span></div>}
      {children}
    </aside>
  )
}

export function CartPage() {
  const { lines, itemCount, subtotal, setQuantity, removeLine, toggleWishlist, isWishlisted } = useStore()
  const navigate = useNavigate()
  const [code, setCode] = useState('')
  const [discountRate, setDiscountRate] = useState(0)
  const [couponMessage, setCouponMessage] = useState('')
  const applyCoupon = () => {
    const rate = COUPONS[code.trim().toUpperCase()]
    setDiscountRate(rate ?? 0)
    setCouponMessage(rate ? 'Coupon applied.' : 'This coupon code is not valid.')
  }

  if (!lines.length) {
    return <div className="container empty-state"><h1>Your bag is empty</h1><Link to="/women" className="btn-black">Continue shopping</Link></div>
  }
  return (
    <div className="container cart-page">
      <section className="cart-items">
        <h1>Your cart items</h1>
        {lines.map(line => (
          <div key={line.key} className="cart-line">
            <ProductImage product={line.product} shadeHex={line.product.shades?.find(shade => shade.name === line.shadeName)?.hex} />
            <div className="cart-line-info">
              <div className="cart-line-brand">{getBrand(line.product.brandSlug)?.name ?? STORE_NAME}</div>
              <div className="cart-line-name">{line.product.name}{line.shadeName && !line.product.name.includes(line.shadeName) ? ` - ${line.shadeName}` : ''}</div>
              <QuantityStepper value={line.quantity} onChange={quantity => setQuantity(line.key, quantity)} />
              <div className="cart-line-price">{formatKwd(line.product.price * line.quantity)}</div>
            </div>
            <div className="cart-line-actions">
              <button type="button" className="round-button" onClick={() => toggleWishlist(line.product.id)} aria-label="Wishlist"><HeartIcon size={20} filled={isWishlisted(line.product.id)} /></button>
              <button type="button" className="round-button" onClick={() => removeLine(line.key)} aria-label="Remove"><TrashIcon size={20} /></button>
            </div>
          </div>
        ))}
      </section>
      <PriceDetails itemCount={itemCount} subtotal={subtotal} discountRate={discountRate}>
        <div className="coupon">
          <h3>Apply Coupon</h3>
          <p>Enter your coupon code if you have one</p>
          <div className="coupon-row">
            <input value={code} onChange={event => setCode(event.target.value)} aria-label="Coupon code" />
            <button type="button" className="btn-gold" onClick={applyCoupon}>APPLY</button>
          </div>
          {couponMessage && <p className={discountRate ? 'coupon-ok' : 'coupon-error'}>{couponMessage}</p>}
        </div>
        <button type="button" className="btn-black btn-block btn-tall" onClick={() => navigate('/checkout', { state: { discountRate } })}>CONTINUE TO PAYMENT</button>
      </PriceDetails>
    </div>
  )
}

export function OrderSuccess() {
  const { orderId } = useParams()
  return (
    <div className="container empty-state order-success">
      <span className="loader-star">✱</span>
      <h1>Thank you! Your order is placed.</h1>
      <p>Order number <strong>#{orderId}</strong>. This is a demo — no payment was taken and nothing will ship.</p>
      <Link to="/women" className="btn-black">Continue shopping</Link>
    </div>
  )
}
