import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { getProductById } from '../data/products'
import { useStore } from '../lib/store'
import { ArrowUpIcon, CloseIcon } from './Icons'
import ProductBuyBox from './ProductBuyBox'
import ProductImage from './ProductImage'

export function QuickView() {
  const { quickViewId, setQuickViewId } = useStore()
  const product = quickViewId ? getProductById(quickViewId) : null
  const [shadeName, setShadeName] = useState(null)
  useEffect(() => setShadeName(product?.shades?.[0].name ?? null), [product])
  if (!product) return null
  const close = () => setQuickViewId(null)
  const shadeHex = product.shades?.find(shade => shade.name === shadeName)?.hex

  return (
    <div className="modal-backdrop" onClick={close}>
      <div className="quick-view" onClick={event => event.stopPropagation()} role="dialog" aria-label={product.name}>
        <button type="button" className="modal-close" onClick={close} aria-label="Close"><CloseIcon size={18} /></button>
        <div className="quick-view-media"><ProductImage product={product} shadeHex={shadeHex} /></div>
        <ProductBuyBox product={product} shadeName={shadeName} onShadeChange={setShadeName} showBrand={false} />
      </div>
    </div>
  )
}

export function Toast() {
  const { toast } = useStore()
  return toast ? <div className="toast" role="status">{toast}</div> : null
}

export function BackToTop() {
  const [isVisible, setVisible] = useState(false)
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  if (!isVisible) return null
  return (
    <button type="button" className="back-to-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top">
      <ArrowUpIcon size={26} />
    </button>
  )
}

// Brief star loader on route change, as the reference site shows between pages.
export function PageLoader() {
  const { pathname } = useLocation()
  const [isLoading, setLoading] = useState(false)
  useEffect(() => {
    window.scrollTo(0, 0)
    setLoading(true)
    const timer = setTimeout(() => setLoading(false), 350)
    return () => clearTimeout(timer)
  }, [pathname])
  return isLoading ? <div className="page-loader" aria-hidden="true"><span className="loader-star">✱</span></div> : null
}
