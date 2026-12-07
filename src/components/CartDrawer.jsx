import { Link } from 'react-router-dom'
import { useStore } from '../lib/store'
import { formatShortKwd } from '../lib/util'
import { QuantityStepper } from './Bits'
import { CloseIcon, HeartIcon } from './Icons'
import ProductImage from './ProductImage'

export default function CartDrawer() {
  const { lines, subtotal, isDrawerOpen, setDrawerOpen, setQuantity, toggleWishlist, isWishlisted } = useStore()
  if (!isDrawerOpen) return null
  const close = () => setDrawerOpen(false)

  return (
    <div className="drawer-backdrop" onClick={close}>
      <aside className="cart-drawer" onClick={event => event.stopPropagation()} aria-label="Shopping bag">
        <button type="button" className="drawer-close" onClick={close} aria-label="Close bag"><CloseIcon size={28} /></button>
        <h3>Shopping Bag</h3>
        <div className="drawer-lines">
          {!lines.length && <p className="muted">Your bag is empty.</p>}
          {lines.map(line => (
            <div key={line.key} className="drawer-line">
              <ProductImage product={line.product} shadeHex={line.product.shades?.find(shade => shade.name === line.shadeName)?.hex} />
              <div className="drawer-line-info">
                <div className="drawer-line-name">{line.product.name}</div>
                <div className="drawer-line-price">{line.product.price.toFixed(3)}KWD</div>
                <div className="drawer-line-controls">
                  <QuantityStepper value={line.quantity} min={0} onChange={quantity => setQuantity(line.key, quantity)} />
                  <button type="button" className="icon-button" onClick={() => toggleWishlist(line.product.id)} aria-label="Wishlist">
                    <HeartIcon size={20} filled={isWishlisted(line.product.id)} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="drawer-footer">
          <div className="drawer-subtotal"><span>Subtotal:</span><span>{formatShortKwd(subtotal)}</span></div>
          <Link to="/checkout/cart" className="btn-black btn-block" onClick={close}>View Bag</Link>
        </div>
      </aside>
    </div>
  )
}
