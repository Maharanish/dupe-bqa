import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { BRANDS, getBrand } from '../data/brands'
import { categoriesFor, categoryUrl } from '../data/catalog'
import { productsFor } from '../data/products'
import { searchProducts } from '../lib/scope'
import { formatKwd } from '../lib/util'
import { useGender } from './Bits'
import { CloseIcon, SearchIcon } from './Icons'
import ProductImage from './ProductImage'

const matches = (text, query) => text.toLowerCase().includes(query.toLowerCase())

export default function SearchBox({ onClose }) {
  const gender = useGender()
  const navigate = useNavigate()
  const inputRef = useRef(null)
  const [query, setQuery] = useState('')
  useEffect(() => {
    inputRef.current?.focus()
    const closeOnEscape = event => event.key === 'Escape' && onClose()
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [onClose])

  const suggestions = useMemo(() => {
    const trimmed = query.trim()
    if (trimmed.length < 2) return null
    return {
      products: searchProducts(productsFor(gender), trimmed).slice(0, 5),
      brands: BRANDS.filter(brand => matches(brand.name, trimmed)).slice(0, 5),
      categories: categoriesFor(gender).filter(category => matches(category.name, trimmed)).slice(0, 4),
    }
  }, [query, gender])

  const submit = event => {
    event.preventDefault()
    if (!query.trim()) return
    navigate(`/${gender}/search?q=${encodeURIComponent(query.trim())}`)
    onClose()
  }
  const isEmpty = suggestions && !suggestions.products.length && !suggestions.brands.length && !suggestions.categories.length

  return (<>
    <div className="search-backdrop" onClick={onClose} />
    <div className="search-overlay" role="dialog" aria-label="Search">
      <form className="container search-form" onSubmit={submit}>
        <SearchIcon size={24} />
        <input ref={inputRef} value={query} onChange={event => setQuery(event.target.value)}
          placeholder="What are you looking for?" aria-label="Search products, brands and categories" />
        <button type="button" onClick={onClose} aria-label="Close search"><CloseIcon /></button>
      </form>
      {suggestions && (
        <div className="container search-suggestions">
          {isEmpty && <p className="muted">No results for “{query}”.</p>}
          {!!suggestions.categories.length && (
            <div><h4>Categories</h4>{suggestions.categories.map(category => (
              <Link key={category.slug} to={categoryUrl(gender, category.slug)} onClick={onClose}>{category.name}</Link>))}</div>
          )}
          {!!suggestions.brands.length && (
            <div><h4>Brands</h4>{suggestions.brands.map(brand => (
              <Link key={brand.slug} to={`/${gender}/brand/${brand.slug}`} onClick={onClose}>{brand.name}</Link>))}</div>
          )}
          {!!suggestions.products.length && (
            <div className="search-products"><h4>Products</h4>{suggestions.products.map(product => (
              <Link key={product.id} to={`/${gender}/p/${product.slug}`} onClick={onClose} className="search-product">
                <ProductImage product={product} />
                <span><strong>{getBrand(product.brandSlug)?.name}</strong> {product.name}<em>{formatKwd(product.price)}</em></span>
              </Link>))}
              <button type="button" className="link-button" onClick={submit}>See all results</button>
            </div>
          )}
        </div>
      )}
    </div>
  </>)
}
