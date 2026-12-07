import { useState } from 'react'
import { Link } from 'react-router-dom'
import { categoryUrl } from '../data/catalog'
import { FACETS, facetOptions } from '../lib/listing'
import { SearchIcon } from './Icons'

function FacetBlock({ facetKey, products, selectedValues, onChange }) {
  const [term, setTerm] = useState('')
  const allOptions = facetOptions(products, facetKey)
  // Like the reference site, a filter only appears when the page has products for it.
  if (!allOptions.length) return null
  const options = allOptions.filter(option => option.label.toLowerCase().includes(term.toLowerCase()))
  const toggle = value => onChange(selectedValues.includes(value)
    ? selectedValues.filter(item => item !== value)
    : [...selectedValues, value])
  const isSearchable = facetKey === 'brand' || facetKey === 'category'

  return (
    <section className="facet">
      <h3>{FACETS[facetKey].title}</h3>
      <button type="button" className="facet-clear" onClick={() => onChange([])}>Clear All</button>
      {isSearchable && (
        <label className="facet-search">
          <input value={term} onChange={event => setTerm(event.target.value)} placeholder="Search here" />
          <SearchIcon size={20} />
        </label>
      )}
      <ul className="facet-options">
        {options.map(option => (
          <li key={option.value}>
            <label>
              <input type="checkbox" checked={selectedValues.includes(option.value)} onChange={() => toggle(option.value)} />
              <span className="facet-label">{option.label}</span>
              <span className="facet-count">{option.count}</span>
            </label>
          </li>
        ))}
        {!options.length && <li className="muted">No matches</li>}
      </ul>
    </section>
  )
}

const SubCategoryBlock = ({ subNav }) => (
  <section className="facet">
    <h3>Category</h3>
    <ul className="facet-links">
      {subNav.items.map(item => (
        <li key={item.slug}><Link to={categoryUrl(subNav.gender, ...subNav.parentSlugs, item.slug)}>{item.name}</Link></li>
      ))}
    </ul>
  </section>
)

export default function FilterSidebar({ scope, selected, onChange, isOpen, onClose }) {
  return (
    <aside className={`filter-sidebar${isOpen ? ' is-open' : ''}`}>
      <div className="filter-sidebar-head mobile-only">
        <strong>Filter</strong>
        <button type="button" className="text-button" onClick={onClose}>Done</button>
      </div>
      {scope.subNav?.items.length > 0 && <SubCategoryBlock subNav={scope.subNav} />}
      {scope.facets.map(facetKey => (
        <FacetBlock key={facetKey} facetKey={facetKey} products={scope.products}
          selectedValues={selected[facetKey] ?? []} onChange={values => onChange({ ...selected, [facetKey]: values })} />
      ))}
    </aside>
  )
}
