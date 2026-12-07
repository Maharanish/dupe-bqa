import { useState } from 'react'
import { Link } from 'react-router-dom'
import { BRANDS, BRAND_GROUPS, brandInitial } from '../data/brands'
import { Breadcrumbs, useGender } from '../components/Bits'
import BrandLogo from '../components/BrandLogo'
import { SearchIcon } from '../components/Icons'

const LETTERS = ['#', ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ']

export default function Brands() {
  const gender = useGender()
  const [group, setGroup] = useState('all')
  const [letter, setLetter] = useState(null)
  const [term, setTerm] = useState('')

  const inGroup = BRANDS.filter(brand => group === 'all' || brand.group === group)
  const lettersWithBrands = new Set(inGroup.map(brandInitial))
  const visibleBrands = inGroup.filter(brand =>
    (!letter || brandInitial(brand) === letter) && brand.name.toLowerCase().includes(term.toLowerCase()))

  return (
    <div className="brands-page">
      <Breadcrumbs crumbs={[{ label: 'Home', to: `/${gender}` }, { label: gender === 'men' ? 'Men' : 'Women', to: `/${gender}` }, { label: 'Brands' }]} />
      <div className="container">
        <div className="brand-groups" role="tablist">
          {[{ key: 'all', label: 'All' }, ...BRAND_GROUPS].map(item => (
            <button key={item.key} type="button" role="tab" aria-selected={group === item.key}
              className={group === item.key ? 'is-active' : undefined} onClick={() => { setGroup(item.key); setLetter(null) }}>
              {item.label}
            </button>
          ))}
          <label className="brand-search">
            <input value={term} onChange={event => setTerm(event.target.value)} placeholder="Search brand" />
            <SearchIcon size={18} />
          </label>
        </div>
        <div className="letter-bar">
          <button type="button" className={!letter ? 'is-active' : undefined} onClick={() => setLetter(null)}>ALL BRANDS</button>
          {LETTERS.map(item => (
            <button key={item} type="button" disabled={!lettersWithBrands.has(item)}
              className={letter === item ? 'is-active' : undefined} onClick={() => setLetter(item)}>
              {item}
            </button>
          ))}
        </div>
        <div className="brand-grid">
          {visibleBrands.map(brand => (
            <Link key={brand.slug} to={`/${gender}/brand/${brand.slug}`} className="brand-grid-item" title={brand.name}>
              <BrandLogo brand={brand} />
            </Link>
          ))}
        </div>
        {!visibleBrands.length && <p className="empty-state">No brands found.</p>}
      </div>
    </div>
  )
}
