import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Layout from './components/Layout'
import { Toast } from './components/Overlays'
import Brands from './pages/Brands'
import Celebrities from './pages/Celebrities'
import { CartPage, CheckoutLayout, OrderSuccess } from './pages/Checkout'
import Home from './pages/Home'
import Listing from './pages/Listing'
import NotFound from './pages/NotFound'
import Payment from './pages/Payment'
import ProductPage from './pages/ProductPage'
import { GiftCard, Wishlist } from './pages/SimplePages'
import { TvIndex, TvVideo } from './pages/Tv'

// Remount per URL so filters, shade and gallery state reset on navigation.
function Keyed({ children }) {
  const { pathname, search } = useLocation()
  return <div key={pathname + search}>{children}</div>
}

const LISTING_ROUTES = [
  ['c/:cat', 'category'], ['c/:cat/:sub', 'category'], ['c/:cat/:sub/:leaf', 'category'],
  ['brand/:slug', 'brand'], ['celebrity/:slug', 'celebrity'], ['exclusive', 'exclusive'],
  ['sets-mini-kits', 'sets'], ['korean-brands', 'korea'], ['search', 'search'],
]

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Navigate to="/women" replace />} />
        <Route path="/checkout" element={<CheckoutLayout />}>
          <Route index element={<Payment />} />
          <Route path="cart" element={<CartPage />} />
          <Route path="success/:orderId" element={<OrderSuccess />} />
        </Route>
        <Route path="/:gender" element={<Layout />}>
          <Route index element={<Keyed><Home /></Keyed>} />
          {LISTING_ROUTES.map(([path, scopeName]) => (
            <Route key={path} path={path} element={<Keyed><Listing scopeName={scopeName} /></Keyed>} />
          ))}
          <Route path="p/:slug" element={<Keyed><ProductPage /></Keyed>} />
          <Route path="brands" element={<Brands />} />
          <Route path="celebrities" element={<Celebrities />} />
          <Route path="tv" element={<TvIndex />} />
          <Route path="tv/:slug" element={<Keyed><TvVideo /></Keyed>} />
          <Route path="wishlist" element={<Wishlist />} />
          <Route path="gift-card" element={<GiftCard />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
      <Toast />
    </>
  )
}
