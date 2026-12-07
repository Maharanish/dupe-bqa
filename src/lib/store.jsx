import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { getProductById } from '../data/products'

const StoreContext = createContext(null)

const readStorage = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback } catch { return fallback }
}
const writeStorage = (key, value) => {
  try { localStorage.setItem(key, JSON.stringify(value)) } catch { /* storage unavailable: keep in memory */ }
}

export const lineKeyOf = (productId, shadeName) => `${productId}:${shadeName ?? ''}`

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => readStorage('vq-cart', []))
  const [wishlist, setWishlist] = useState(() => readStorage('vq-wishlist', []))
  const [isDrawerOpen, setDrawerOpen] = useState(false)
  const [toast, setToast] = useState(null)
  const [quickViewId, setQuickViewId] = useState(null)
  const toastTimer = useRef(null)

  useEffect(() => writeStorage('vq-cart', cart), [cart])
  useEffect(() => writeStorage('vq-wishlist', wishlist), [wishlist])

  const notify = message => {
    setToast(message)
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(null), 2400)
  }

  const addToCart = (product, { quantity = 1, shadeName = null, openDrawer = true } = {}) => {
    const key = lineKeyOf(product.id, shadeName)
    setCart(currentLines => {
      const existing = currentLines.find(line => line.key === key)
      if (existing) return currentLines.map(line => (line.key === key ? { ...line, quantity: line.quantity + quantity } : line))
      return [...currentLines, { key, productId: product.id, shadeName, quantity }]
    })
    if (openDrawer) setDrawerOpen(true)
    else notify('Added to your bag')
  }

  const setQuantity = (key, quantity) =>
    setCart(currentLines => currentLines
      .map(line => (line.key === key ? { ...line, quantity } : line))
      .filter(line => line.quantity > 0))

  const removeLine = key => setCart(currentLines => currentLines.filter(line => line.key !== key))
  const clearCart = () => setCart([])

  const isWishlisted = productId => wishlist.includes(productId)
  const toggleWishlist = productId => {
    const wasSaved = wishlist.includes(productId)
    setWishlist(currentIds => (wasSaved ? currentIds.filter(id => id !== productId) : [...currentIds, productId]))
    notify(wasSaved ? 'Removed from wishlist' : 'Added to wishlist')
  }

  const lines = useMemo(
    () => cart.map(line => ({ ...line, product: getProductById(line.productId) })).filter(line => line.product),
    [cart],
  )
  const itemCount = lines.reduce((total, line) => total + line.quantity, 0)
  const subtotal = lines.reduce((total, line) => total + line.quantity * line.product.price, 0)

  const value = {
    lines, itemCount, subtotal, addToCart, setQuantity, removeLine, clearCart,
    wishlist, isWishlisted, toggleWishlist,
    isDrawerOpen, setDrawerOpen, toast, notify, quickViewId, setQuickViewId,
  }
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export const useStore = () => useContext(StoreContext)
