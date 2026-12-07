import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useStore } from '../lib/store'
import { formatShortKwd } from '../lib/util'

const DELIVERY_OPTIONS = [
  { key: 'standard', label: 'Standard Delivery (2-3 days)', fee: 1 },
  { key: 'express', label: 'Express Delivery (same day)', fee: 2.5 },
]
const ADDRESS_FIELDS = [['fullName', 'Full Name'], ['area', 'Area'], ['block', 'Block'], ['street', 'Street'], ['house', 'House / Building']]

// Demo checkout: address + delivery only. No card or payment fields by design.
export default function Payment() {
  const { lines, itemCount, subtotal, clearCart } = useStore()
  const navigate = useNavigate()
  const discountRate = useLocation().state?.discountRate ?? 0
  const [address, setAddress] = useState({})
  const [deliveryKey, setDeliveryKey] = useState('standard')
  const [error, setError] = useState('')
  const delivery = DELIVERY_OPTIONS.find(option => option.key === deliveryKey)
  const discount = subtotal * discountRate
  const total = subtotal - discount + delivery.fee

  if (!lines.length) return <div className="container empty-state"><h1>Your bag is empty</h1><Link to="/women" className="btn-black">Continue shopping</Link></div>

  const placeOrder = event => {
    event.preventDefault()
    const missing = ADDRESS_FIELDS.find(([key]) => !address[key]?.trim())
    if (missing) { setError(`Please fill in ${missing[1]}.`); return }
    const orderId = String(Date.now()).slice(-8)
    clearCart()
    navigate(`/checkout/success/${orderId}`, { replace: true })
  }

  return (
    <form className="container cart-page" onSubmit={placeOrder}>
      <section className="cart-items checkout-form">
        <h1>Delivery Address</h1>
        <div className="form-grid">
          {ADDRESS_FIELDS.map(([key, label]) => (
            <label key={key}>{label}
              <input value={address[key] ?? ''} onChange={event => setAddress({ ...address, [key]: event.target.value })} />
            </label>
          ))}
        </div>
        <h1>Delivery Method</h1>
        {DELIVERY_OPTIONS.map(option => (
          <label key={option.key} className="radio-row">
            <input type="radio" name="delivery" checked={deliveryKey === option.key} onChange={() => setDeliveryKey(option.key)} />
            {option.label} <span>{formatShortKwd(option.fee)}</span>
          </label>
        ))}
        <h1>Payment</h1>
        <label className="radio-row"><input type="radio" checked readOnly /> Cash on Delivery <span className="muted">(demo only)</span></label>
        {error && <p className="coupon-error">{error}</p>}
      </section>
      <aside className="price-details">
        <h2>PRICE DETAILS ({itemCount} ITEMS)</h2>
        <div className="price-row"><span>SUB TOTAL</span><span>{formatShortKwd(subtotal)}</span></div>
        {discount > 0 && <div className="price-row"><span>COUPON DISCOUNT</span><span>- {formatShortKwd(discount)}</span></div>}
        <div className="price-row"><span>DELIVERY</span><span>{formatShortKwd(delivery.fee)}</span></div>
        <div className="price-row price-row--total"><span>TOTAL</span><span>{formatShortKwd(total)}</span></div>
        <button type="submit" className="btn-black btn-block btn-tall">PLACE ORDER</button>
        <Link to="/checkout/cart" className="back-link">Back to bag</Link>
      </aside>
    </form>
  )
}
