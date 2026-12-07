import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useStore } from '../lib/store'
import { Logo, useGender } from './Bits'
import CategoryBar from './CategoryBar'
import {
  BagIcon, ChevronDown, FacebookIcon, HeartIcon, InstagramIcon, MenuIcon, SearchIcon, SnapchatIcon, UserIcon, XLogoIcon, YoutubeIcon,
} from './Icons'
import MobileMenu from './MobileMenu'
import SearchBox from './SearchBox'

const SOCIAL_ICONS = [InstagramIcon, FacebookIcon, XLogoIcon, YoutubeIcon, SnapchatIcon]
const COUNTRIES = ['Kuwait', 'Saudi Arabia', 'UAE', 'Qatar', 'Bahrain', 'Oman']

function TopBar() {
  const { notify } = useStore()
  const [country, setCountry] = useState(COUNTRIES[0])
  return (
    <div className="top-bar">
      <div className="container top-bar-inner">
        <div className="socials">
          {SOCIAL_ICONS.map((Icon, index) => <a key={index} href="#social" onClick={event => event.preventDefault()} aria-label="Social link"><Icon size={18} /></a>)}
        </div>
        <span className="demo-note">Demo store · not affiliated with any retailer</span>
        <div className="top-bar-right">
          <button type="button" className="text-button" onClick={() => notify('Log in is disabled in this demo')}>Log In</button>
          <label className="country-select">
            <span className="flag" aria-hidden="true" />
            <select value={country} onChange={event => setCountry(event.target.value)} aria-label="Country">
              {COUNTRIES.map(name => <option key={name}>{name}</option>)}
            </select>
            <ChevronDown size={14} />
          </label>
          <button type="button" className="text-button arabic-link" onClick={() => notify('Arabic version is not part of this demo')}>العربية</button>
        </div>
      </div>
    </div>
  )
}

const CountBadge = ({ count }) => <span className="count-badge">{count}</span>

export default function Header() {
  const gender = useGender()
  const { itemCount, wishlist, setDrawerOpen, notify } = useStore()
  const [isSearchOpen, setSearchOpen] = useState(false)
  const [isMenuOpen, setMenuOpen] = useState(false)
  const primaryLinks = [
    { label: 'Women', to: '/women', end: true, active: gender === 'women' },
    { label: 'Men', to: '/men', end: true, active: gender === 'men' },
    { label: 'TV', to: `/${gender}/tv` },
    { label: 'Celebrities', to: `/${gender}/celebrities` },
    { label: 'Brands', to: `/${gender}/brands` },
    { label: 'Gift Card', to: `/${gender}/gift-card` },
  ]

  return (
    <header className="site-header">
      <TopBar />
      <div className="main-bar">
        <div className="container main-bar-inner">
          <button type="button" className="icon-button menu-toggle" onClick={() => setMenuOpen(true)} aria-label="Open menu"><MenuIcon size={26} /></button>
          <Logo to={`/${gender}`} />
          <nav className="primary-nav">
            {primaryLinks.map(link => (
              <NavLink key={link.label} to={link.to} end={link.end}
                className={({ isActive }) => (isActive || link.active ? 'is-active' : undefined)}>
                {link.label}
              </NavLink>
            ))}
          </nav>
          <div className="header-icons">
            <button type="button" className="icon-button" onClick={() => setSearchOpen(true)} aria-label="Search"><SearchIcon size={28} /></button>
            <button type="button" className="icon-button desktop-only" onClick={() => notify('Accounts are disabled in this demo')} aria-label="Account"><UserIcon size={28} /></button>
            <Link to={`/${gender}/wishlist`} className="icon-button" aria-label="Wishlist"><HeartIcon size={28} /><CountBadge count={wishlist.length} /></Link>
            <button type="button" className="icon-button" onClick={() => setDrawerOpen(true)} aria-label="Shopping bag"><BagIcon size={28} /><CountBadge count={itemCount} /></button>
          </div>
        </div>
      </div>
      <CategoryBar />
      {isSearchOpen && <SearchBox onClose={() => setSearchOpen(false)} />}
      {isMenuOpen && <MobileMenu links={primaryLinks} onClose={() => setMenuOpen(false)} />}
    </header>
  )
}
