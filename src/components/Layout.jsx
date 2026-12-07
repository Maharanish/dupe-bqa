import { Outlet, useParams } from 'react-router-dom'
import NotFound from '../pages/NotFound'
import CartDrawer from './CartDrawer'
import Footer from './Footer'
import Header from './Header'
import { BackToTop, PageLoader, QuickView } from './Overlays'

export default function Layout() {
  const { gender } = useParams()
  const isKnownStorefront = gender === 'women' || gender === 'men'
  return (
    <>
      <Header />
      <main className="site-main">{isKnownStorefront ? <Outlet /> : <NotFound />}</main>
      <Footer />
      <CartDrawer />
      <QuickView />
      <BackToTop />
      <PageLoader />
    </>
  )
}
