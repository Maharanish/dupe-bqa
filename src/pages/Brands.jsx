import { useState } from 'react'
import { Link } from 'react-router-dom'
import { BRANDS, brandInitial } from '../data/brands'
import { Breadcrumbs, useGender } from '../components/Bits'
import BrandLogo from '../components/BrandLogo'
import { SearchIcon } from '../components/Icons'

// Same order as the reference: A–Z first, '#' (digits/symbols) last.
const LETTERS = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ', '#']

export default function Brands() {
  const gender = useGender()
  const [letter, setLetter] = useState(null)
  const [term, setTerm] = useState('')

  const lettersWithBrands = new Set(BRANDS.map(brandInitial))
  const visibleBrands = BRANDS.filter(brand =>
    (!letter || brandInitial(brand) === letter) && brand.name.toLowerCase().includes(term.toLowerCase()))

  return (
    <div className="brands-page">
      <Breadcrumbs crumbs={[{ label: 'Home', to: `/${gender}` }, { label: gender === 'men' ? 'Men' : 'Women' }]} />
      <div className="container">
        <div className="brand-gender-tabs">
          <Link to="/women/brands" className={gender === 'women' ? 'is-active' : undefined}>Women</Link>
          <Link to="/men/brands" className={gender === 'men' ? 'is-active' : undefined}>Men</Link>
        </div>
        <div className="page-head brand-head">
          <div>
            <h1 className="listing-title">Brands</h1>
            <p className="result-note">( Showing {visibleBrands.length} results )</p>
          </div>
          <label className="brand-search">
            <input value={term} onChange={event => setTerm(event.target.value)} placeholder="Search by Brand" />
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
