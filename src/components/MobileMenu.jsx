import { useState } from 'react'
import { Link } from 'react-router-dom'
import { categoriesFor, categoryUrl } from '../data/catalog'
import { Logo, useGender } from './Bits'
import { ChevronDown, CloseIcon } from './Icons'

export default function MobileMenu({ links, onClose }) {
  const gender = useGender()
  const [expandedSlug, setExpandedSlug] = useState(null)
  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <aside className="mobile-menu" onClick={event => event.stopPropagation()}>
        <div className="mobile-menu-head">
          <Logo to={`/${gender}`} />
          <button type="button" className="icon-button" onClick={onClose} aria-label="Close menu"><CloseIcon /></button>
        </div>
        <nav className="mobile-primary">
          {links.map(link => <Link key={link.label} to={link.to} onClick={onClose}>{link.label}</Link>)}
        </nav>
        <ul className="mobile-categories">
          {categoriesFor(gender).map(category => (
            <li key={category.slug}>
              <div className="mobile-category-row">
                <Link to={categoryUrl(gender, category.slug)} onClick={onClose}>{category.name}</Link>
                <button type="button" aria-label={`Show ${category.name} subcategories`}
                  onClick={() => setExpandedSlug(expandedSlug === category.slug ? null : category.slug)}>
                  <ChevronDown size={18} className={expandedSlug === category.slug ? 'rotated' : undefined} />
                </button>
              </div>
              {expandedSlug === category.slug && (
                <ul className="mobile-subs">
                  {category.children.map(sub => (
                    <li key={sub.slug}><Link to={categoryUrl(gender, category.slug, sub.slug)} onClick={onClose}>{sub.name}</Link></li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </aside>
    </div>
  )
}
