import { useEffect, useMemo, useRef, useState } from 'react'
import { useParams, useSearchParams } from 'react-router-dom'
import { Breadcrumbs, useGender } from '../components/Bits'
import FilterSidebar from '../components/FilterSidebar'
import { FilterIcon } from '../components/Icons'
import ListingBanner from '../components/ListingBanner'
import ProductCard from '../components/ProductCard'
import { SORT_OPTIONS, applyFilters, sortProducts } from '../lib/listing'
import { resolveScope } from '../lib/scope'
import NotFound from './NotFound'

const PAGE_SIZE = 24

function useInfiniteCount(total, resetKey) {
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)
  const sentinelRef = useRef(null)
  useEffect(() => setVisibleCount(PAGE_SIZE), [resetKey])
  useEffect(() => {
    const sentinel = sentinelRef.current
    if (!sentinel || visibleCount >= total) return undefined
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setVisibleCount(count => count + PAGE_SIZE)
    }, { rootMargin: '400px' })
    observer.observe(sentinel)
    return () => observer.disconnect()
  }, [visibleCount, total])
  return [visibleCount, sentinelRef]
}

export default function Listing({ scopeName }) {
  const gender = useGender()
  const params = useParams()
  const [searchParams] = useSearchParams()
  const query = searchParams.get('q') ?? ''
  const scope = useMemo(() => resolveScope(scopeName, gender, params, query), [scopeName, gender, params, query])
  const [selected, setSelected] = useState({})
  const [sortKey, setSortKey] = useState('')
  const [isFilterOpen, setFilterOpen] = useState(false)

  const results = useMemo(
    () => (scope ? sortProducts(applyFilters(scope.products, selected), sortKey) : []),
    [scope, selected, sortKey],
  )
  const [visibleCount, sentinelRef] = useInfiniteCount(results.length, `${JSON.stringify(selected)}${sortKey}`)
  if (!scope) return <NotFound />

  return (
    <div className="listing-page">
      <Breadcrumbs crumbs={scope.crumbs} />
      <div className="container">
        <h1 className="listing-title">{scope.title}</h1>
        <div className="listing-layout">
          <FilterSidebar scope={scope} selected={selected} onChange={setSelected} isOpen={isFilterOpen} onClose={() => setFilterOpen(false)} />
          <div className="listing-main">
            <ListingBanner scope={scope} />
            <div className="listing-toolbar">
              <button type="button" className="filter-toggle mobile-only" onClick={() => setFilterOpen(true)}><FilterIcon size={18} /> Filter</button>
              <span className="result-count">{results.length} products</span>
              <label className="sort-select">
                Sort By
                <select value={sortKey} onChange={event => setSortKey(event.target.value)}>
                  {SORT_OPTIONS.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}
                </select>
              </label>
            </div>
            {results.length ? (
              <div className="product-grid">
                {results.slice(0, visibleCount).map(product => <ProductCard key={product.id} product={product} />)}
              </div>
            ) : (
              <p className="empty-state">{query || scopeName !== 'search' ? 'No products match your selection.' : 'Type in the search bar to find products.'}</p>
            )}
            <div ref={sentinelRef} className="grid-sentinel" />
          </div>
        </div>
      </div>
    </div>
  )
}
