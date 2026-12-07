import { BRANDS, getBrand } from '../data/brands'
import { categoryUrl, findCategoryPath } from '../data/catalog'
import { getCelebrity } from '../data/people'
import { productsFor } from '../data/products'

const genderLabel = gender => (gender === 'men' ? 'Men' : 'Women')
const baseCrumbs = gender => [{ label: 'Home', to: `/${gender}` }, { label: genderLabel(gender), to: `/${gender}` }]

export function searchProducts(products, query) {
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean)
  if (!terms.length) return []
  return products.filter(product => {
    const haystack = `${product.name} ${getBrand(product.brandSlug)?.name ?? ''} ${product.categorySlug} ${product.subSlug} ${product.leafSlug ?? ''}`.toLowerCase()
    return terms.every(term => haystack.includes(term))
  })
}

function categoryScope(gender, params, products) {
  const { category, sub, leaf } = findCategoryPath(gender, params.cat, params.sub, params.leaf)
  if (!category) return null
  const trail = [category, sub, leaf].filter(Boolean)
  const crumbs = trail.map((node, depth) => ({
    label: node.name,
    to: categoryUrl(gender, ...trail.slice(0, depth + 1).map(item => item.slug)),
  }))
  return {
    title: trail.at(-1).name,
    crumbs: [...baseCrumbs(gender), ...crumbs],
    products: products.filter(product => product.categorySlug === category.slug
      && (!sub || product.subSlug === sub.slug) && (!leaf || product.leafSlug === leaf.slug)),
    facets: ['brand', 'price', 'type'],
    subNav: !leaf ? { gender, parentSlugs: trail.map(node => node.slug), items: (sub ?? category).children } : null,
    banner: category.slug === 'korea-town' && !sub ? 'korea' : null,
  }
}

const RESOLVERS = {
  category: categoryScope,
  brand: (gender, params, products) => {
    const brand = getBrand(params.slug)
    if (!brand) return null
    return {
      title: brand.name,
      crumbs: [...baseCrumbs(gender), { label: 'Brands', to: `/${gender}/brands` }, { label: brand.name }],
      products: products.filter(product => product.brandSlug === brand.slug),
      facets: ['category', 'price', 'type'],
      brand,
    }
  },
  celebrity: (gender, params, products) => {
    const celebrity = getCelebrity(params.slug)
    if (!celebrity) return null
    return {
      title: celebrity.name,
      crumbs: [...baseCrumbs(gender), { label: celebrity.name }],
      products: products.filter(product => product.celebritySlugs.includes(celebrity.slug)),
      facets: ['category', 'brand', 'price'],
      celebrity,
    }
  },
  exclusive: (gender, params, products) => ({
    title: 'Exclusive',
    crumbs: [...baseCrumbs(gender), { label: 'Exclusive' }],
    products: products.filter(product => product.exclusive),
    facets: ['category', 'brand', 'price'],
  }),
  sets: (gender, params, products) => ({
    title: 'Sets & Mini Kits',
    crumbs: [...baseCrumbs(gender), { label: 'Sets & Mini Kits' }],
    products: products.filter(product => product.isSet),
    facets: ['category', 'brand', 'price', 'type'],
  }),
  korea: (gender, params, products) => {
    const koreaBrands = new Set(BRANDS.filter(brand => brand.group === 'korea').map(brand => brand.slug))
    return {
      title: 'Korean Brands',
      crumbs: [...baseCrumbs(gender), { label: 'Korean Brands' }],
      products: products.filter(product => koreaBrands.has(product.brandSlug)),
      facets: ['category', 'brand', 'price'],
      banner: 'korea',
    }
  },
  search: (gender, params, products, query) => ({
    title: query ? `Search results for "${query}"` : 'Search',
    crumbs: [...baseCrumbs(gender), { label: 'Search' }],
    products: searchProducts(products, query),
    facets: ['category', 'brand', 'price', 'type'],
  }),
}

export function resolveScope(scopeName, gender, params, query = '') {
  return RESOLVERS[scopeName]?.(gender, params, productsFor(gender), query) ?? null
}
