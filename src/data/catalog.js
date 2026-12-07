import { slugify } from '../lib/util'
import TAXONOMY from './taxonomy.json'

// Category tree per storefront, taken from the reference site's own category data (snapshot 7 Dec 2026).
const SET_PATTERN = /gift sets?|value sets?|sets & mini kits/i
const VISIBLE_IN_BAR = 9
const ALL_CATEGORY_FROM = 7

const toNode = raw => {
  const name = (typeof raw === 'string' ? raw : raw.name).trim()
  const children = typeof raw === 'string' ? [] : raw.children.map(toNode)
  return { name, slug: slugify(name), isSet: SET_PATTERN.test(name) && !children.length, children }
}

const STOREFRONTS = Object.fromEntries(Object.entries(TAXONOMY).map(([gender, { bar, categories }]) => {
  const nodes = categories.map(toNode)
  const bySlug = new Map(nodes.map(node => [node.slug, node]))
  const ordered = bar.map(name => bySlug.get(slugify(name))).filter(Boolean)
  return [gender, { nodes: ordered, bySlug }]
}))

const storefront = gender => STOREFRONTS[gender] ?? STOREFRONTS.women

export const GENDERS = Object.keys(STOREFRONTS)
export const getCategory = (gender, slug) => storefront(gender).bySlug.get(slug)
export const categoriesFor = gender => storefront(gender).nodes
export const barCategoriesFor = gender => categoriesFor(gender).slice(0, VISIBLE_IN_BAR)
export const allCategoryMenuFor = gender => categoriesFor(gender).slice(ALL_CATEGORY_FROM)

export function findCategoryPath(gender, categorySlug, subSlug, leafSlug) {
  const category = getCategory(gender, categorySlug)
  const sub = subSlug ? category?.children.find(child => child.slug === subSlug) : null
  const leaf = leafSlug ? sub?.children.find(child => child.slug === leafSlug) : null
  return { category, sub, leaf }
}

export const categoryName = slug =>
  GENDERS.map(gender => getCategory(gender, slug)?.name).find(Boolean) ?? slug

export const categoryUrl = (gender, ...slugs) => `/${gender}/c/${slugs.filter(Boolean).join('/')}`
