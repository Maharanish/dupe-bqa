import { getBrand } from '../data/brands'
import { getCategory } from '../data/catalog'
import { sortAlphabetically } from './util'

export const SORT_OPTIONS = [
  { value: '', label: 'Select' },
  { value: 'newest', label: 'New Arrivals' },
  { value: 'popular', label: 'Popularity' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'discount', label: 'Discount' },
]

const SORTERS = {
  newest: (first, second) => second.newness - first.newness,
  popular: (first, second) => second.popularity - first.popularity,
  'price-asc': (first, second) => first.price - second.price,
  'price-desc': (first, second) => second.price - first.price,
  discount: (first, second) => second.discount - first.discount,
}

export const sortProducts = (products, sortKey) =>
  (SORTERS[sortKey] ? [...products].sort(SORTERS[sortKey]) : products)

export const PRICE_BUCKETS = [
  { key: 'under-5', label: 'Under 5 KWD', test: price => price < 5 },
  { key: '5-15', label: '5 - 15 KWD', test: price => price >= 5 && price < 15 },
  { key: '15-30', label: '15 - 30 KWD', test: price => price >= 15 && price < 30 },
  { key: '30-plus', label: '30 KWD & above', test: price => price >= 30 },
]

// Each facet knows how to read a product's value and label it.
export const FACETS = {
  brand: { title: 'Brand', valueOf: product => product.brandSlug, labelOf: slug => getBrand(slug)?.name ?? slug },
  category: { title: 'Category', valueOf: product => product.categorySlug, labelOf: slug => getCategory(slug)?.name ?? slug },
  price: {
    title: 'Price',
    valueOf: product => PRICE_BUCKETS.find(bucket => bucket.test(product.price))?.key,
    labelOf: key => PRICE_BUCKETS.find(bucket => bucket.key === key)?.label ?? key,
    keepOrder: true,
  },
  type: {
    title: 'Type',
    valueOf: product => (product.exclusive ? 'exclusive' : 'regular'),
    labelOf: key => (key === 'exclusive' ? 'Exclusive' : 'Regular'),
    keepOrder: true,
  },
}

export function facetOptions(products, facetKey) {
  const facet = FACETS[facetKey]
  const counts = new Map()
  for (const product of products) {
    const value = facet.valueOf(product)
    if (value) counts.set(value, (counts.get(value) ?? 0) + 1)
  }
  const options = [...counts].map(([value, count]) => ({ value, count, label: facet.labelOf(value) }))
  if (facetKey === 'price') return PRICE_BUCKETS.map(bucket => options.find(option => option.value === bucket.key)).filter(Boolean)
  return facet.keepOrder ? options : sortAlphabetically(options, option => option.label)
}

export const applyFilters = (products, selected) =>
  products.filter(product => Object.entries(selected).every(([facetKey, values]) =>
    !values.length || values.includes(FACETS[facetKey].valueOf(product))))
