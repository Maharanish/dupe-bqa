import { useState } from 'react'
import { Link } from 'react-router-dom'
import { allCategoryMenuFor, barCategoriesFor, categoryUrl } from '../data/catalog'
import { useGender } from './Bits'
import { ChevronDown } from './Icons'
import MegaMenu from './MegaMenu'

export default function CategoryBar() {
  const gender = useGender()
  const [openSlug, setOpenSlug] = useState(null)
  const closeMenus = () => setOpenSlug(null)
  const openCategory = barCategoriesFor(gender).find(category => category.slug === openSlug)

  return (
    <div className="category-bar-wrap" onMouseLeave={closeMenus}>
      <nav className="category-bar">
        <div className="container category-bar-inner">
          <ul className="category-links">
            {barCategoriesFor(gender).map(category => (
              <li key={category.slug} onMouseEnter={() => setOpenSlug(category.slug)}>
                <Link to={categoryUrl(gender, category.slug)} onClick={closeMenus}
                  className={openSlug === category.slug ? 'is-open' : undefined}>
                  {category.name.toUpperCase()}
                </Link>
              </li>
            ))}
          </ul>
          <div className="all-category" onMouseEnter={() => setOpenSlug('__all')}>
            <button type="button" onClick={() => setOpenSlug(openSlug === '__all' ? null : '__all')}>
              ALL CATEGORY <ChevronDown size={18} />
            </button>
            {openSlug === '__all' && (
              <ul className="all-category-list">
                {allCategoryMenuFor(gender).map(category => (
                  <li key={category.slug}>
                    <Link to={categoryUrl(gender, category.slug)} onClick={closeMenus}>{category.name}</Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </nav>
      {openCategory && (
        <div className="mega-wrap">
          <MegaMenu key={openCategory.slug} category={openCategory} gender={gender} onNavigate={closeMenus} />
        </div>
      )}
    </div>
  )
}
