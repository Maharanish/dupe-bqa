import { getBrand } from '../data/brands'
import { categoryName } from '../data/catalog'
import { sortAlphabetically } from './util'

export const SORT_OPTIONS = [
  { value: '', label: 'Select' },
  { value: 'newest', label: 'Latest' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
]

const SORTERS = {
  newest: (first, second) => second.newness - first.newness,
  'price-asc': (first, second) => first.price - second.price,
  'price-desc': (first, second) => second.price - first.price,
}

export const sortProducts = (products, sortKey) =>
  (SORTERS[sortKey] ? [...products].sort(SORTERS[sortKey]) : products)

const PRICE_BUCKETS = [
  { key: 'under-5', label: 'Under 5 KWD', test: product => product.price < 5 },
  { key: '5-15', label: '5 - 15 KWD', test: product => product.price >= 5 && product.price < 15 },
  { key: '15-30', label: '15 - 30 KWD', test: product => product.price >= 15 && product.price < 30 },
  { key: '30-plus', label: '30 KWD & above', test: product => product.price >= 30 },
]

// Cumulative like the reference site: a 45% discount counts under 40%, 30%, 20% and 10% & above.
const DISCOUNT_BUCKETS = [
  ...[50, 40, 30, 20, 10].map(threshold => ({
    key: `${threshold}-plus`, label: `${threshold}% & above`, test: product => product.discount >= threshold,
  })),
  { key: 'upto-10', label: 'Upto 10%', test: product => product.discount > 0 && product.discount < 10 },
]

const EXCLUSIVE_BUCKETS = [{ key: 'celebrity-exclusive', label: 'Celebrity Exclusive', test: product => product.exclusive }]

const bucketFacet = (title, buckets) => ({
  title,
  buckets,
  valuesOf: product => buckets.filter(bucket => bucket.test(product)).map(bucket => bucket.key),
  labelOf: key => buckets.find(bucket => bucket.key === key)?.label ?? key,
})

// Each facet lists the values a product carries (one or several) and how to label them.
export const FACETS = {
  category: { title: 'Category', valuesOf: product => [product.categorySlug], labelOf: categoryName },
  brand: { title: 'Brand', valuesOf: product => [product.brandSlug], labelOf: slug => getBrand(slug)?.name ?? slug },
  price: bucketFacet('Price', PRICE_BUCKETS),
  discount: bucketFacet('Discount', DISCOUNT_BUCKETS),
  exclusive: bucketFacet('Exclusive', EXCLUSIVE_BUCKETS),
}

// Facets shown on a listing, minus the one the page is already scoped to (e.g. no Brand filter on a brand page).
export const facetsExcept = scopedFacet => Object.keys(FACETS).filter(facetKey => facetKey !== scopedFacet)

export function facetOptions(products, facetKey) {
  const facet = FACETS[facetKey]
  const counts = new Map()
  for (const product of products) {
    for (const value of facet.valuesOf(product)) counts.set(value, (counts.get(value) ?? 0) + 1)
  }
  const options = [...counts].map(([value, count]) => ({ value, count, label: facet.labelOf(value) }))
  if (facet.buckets) return facet.buckets.map(bucket => options.find(option => option.value === bucket.key)).filter(Boolean)
  return sortAlphabetically(options, option => option.label)
}

export const applyFilters = (products, selected) =>
  products.filter(product => Object.entries(selected).every(([facetKey, values]) =>
    !values.length || FACETS[facetKey].valuesOf(product).some(value => values.includes(value))))
