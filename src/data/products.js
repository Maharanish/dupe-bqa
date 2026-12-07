import { GENDERS, categoriesFor } from './catalog'
import { BRANDS, brandsInGroup } from './brands'
import { CELEBRITIES } from './people'
import { between, pick, seededRandom, slugify } from '../lib/util'

const ADJECTIVES = ['Velvet', 'Silk', 'Rosy', 'Luminous', 'Pure', 'Golden', 'Soft Focus', 'Hydra', 'Matte', 'Glow',
  'Radiant', 'Blooming', 'Satin', 'Midnight', 'Amber', 'Pearl', 'Cloud', 'Petal', 'Desert', 'Royal', 'Dewy', 'Sheer']

export const SHADES = [
  { name: 'Lovely Pink', hex: '#e9a3b5' }, { name: 'Vivid Pink', hex: '#e0607e' }, { name: 'Awestruck', hex: '#a3485a' },
  { name: 'Nude Beige', hex: '#d9b199' }, { name: 'Warm Honey', hex: '#c58b5c' }, { name: 'Cocoa', hex: '#7a4b35' },
  { name: 'Ruby Red', hex: '#b3122e' }, { name: 'Coral Clash', hex: '#ee7a63' }, { name: 'Plum', hex: '#6d2f4f' },
  { name: 'Champagne', hex: '#e8cfa6' }, { name: 'Medium', hex: '#c9956f' }, { name: 'Brick of Time', hex: '#9c3b2b' },
]

const KIND_RULES = [
  [/gift set|value|sets? &|mini kit/i, 'set'], [/mascara|lash serum/i, 'mascara'], [/liner|brow|pencil/i, 'pencil'],
  [/lip(stick| tint)/i, 'lipstick'], [/gloss|lip balm|lip scrub/i, 'tube'], [/palette|shadow|blush|highlight|corrector/i, 'palette'],
  [/brush|sponge|roller|tools?$|nail tools/i, 'brush'], [/nail/i, 'nail'], [/perfume|fragrance|mist|oud|home scents/i, 'perfume'],
  [/bakhoor|incense|candle|diffuser/i, 'jar'], [/serum|oil|primer|foundation|concealer|toner|lash glue/i, 'dropper'],
  [/shampoo|conditioner|wash|cleanser|micellar|deodorant|spray/i, 'pump'], [/cream|mask|balm|butter|scrub|lotion|care/i, 'jar'],
  [/glasses|lenses/i, 'glasses'], [/soap|bomb|salt/i, 'bar'], [/dryer|straightener|device|headphone/i, 'device'],
  [/watch/i, 'watch'], [/bag|wallet|holder|clutch|tote|backpack|satchel|luggage|hobo/i, 'bag'],
  [/jewel|earring|necklace|bracelet|bangle|ring|anklet|brooch|charm|choker|chain/i, 'jewelry'],
  [/sneaker|sandal|heel|shoe|boot|loafer|slide|pump|stiletto|ballerina|footwear/i, 'shoe'],
  [/dress|abaya|kaftan|top|shirt|hoodie|jogger|legging|\bbras?\b|short|sock|pant|jacket|jean|wear|robe|pyjama|tracksuit|apparel|poncho|fabric|skirt/i, 'apparel'],
  [/phone|cable|charger|power|speaker|earphone|headphone|audio|camera|smart|gaming|computer|car |bike|appliance|blender|coffee|vacuum|iron|light|tripod|gps|purifier|fan/i, 'device'],
  [/mug|cup|bottle|tumbler|flask|drink|tea|kitchen|dinner|plate|bowl|tray|cutlery|vase|clock|cushion|throw|tissue|book|game|cooler|lunch|blanket/i, 'jar'],
]
const kindFor = name => KIND_RULES.find(([pattern]) => pattern.test(name))?.[1] ?? 'tube'
const SHADED_KINDS = new Set(['lipstick', 'pencil', 'tube', 'nail', 'dropper', 'palette'])

const PRICE_RANGES = { perfume: [12, 95], device: [25, 160], shoe: [18, 70], apparel: [12, 60], set: [8, 65], glasses: [15, 80] }
const roundToQuarter = amount => Math.round(amount * 4) / 4

function brandPoolFor(category) {
  if (category.slug === 'korea-town') return brandsInGroup('korea')
  if (category.slug === 'arabic-fragrances') return brandsInGroup('kse')
  if (category.slug === 'skin-care') return BRANDS
  return BRANDS.filter(brand => brand.group !== 'korea')
}

function buildProduct({ random, gender, category, sub, leaf, index }) {
  const groupNode = leaf ?? sub ?? category
  const brand = pick(random, brandPoolFor(category))
  const kind = kindFor(groupNode.name)
  const isSet = Boolean(groupNode.isSet || random() < 0.12)
  const pieces = isSet ? between(random, 2, 14) : 0
  const adjective = pick(random, ADJECTIVES)
  const baseName = groupNode.isSet ? `${category.name.split(' ')[0]} Essentials` : groupNode.name.replace(/s$/, '')
  const shade = SHADED_KINDS.has(kind) && category.slug === 'makeup' && !isSet ? pick(random, SHADES) : null
  const name = isSet
    ? `${adjective} ${baseName} Set - ${pieces} pcs`
    : `${adjective} ${baseName}${shade ? ` - N.${between(random, 10, 120)} - ${shade.name}` : ''}`
  const [minPrice, maxPrice] = PRICE_RANGES[isSet ? 'set' : kind] ?? [3, 28]
  const price = roundToQuarter(minPrice + random() * (maxPrice - minPrice))
  const discount = random() < 0.35 ? pick(random, [10, 15, 20, 25, 30, 40, 50]) : 0
  const code = 1000 + index * 37 + between(random, 0, 30)
  const celebritySlugs = random() < 0.3 ? [pick(random, CELEBRITIES).slug] : []
  const includes = isSet
    ? Array.from({ length: Math.min(pieces, 4) }, () => `${brand.name} - ${pick(random, ADJECTIVES)} ${groupNode.isSet ? pick(random, ['Mini Cream', 'Serum', 'Balm', 'Mist', 'Lip Tint']) : groupNode.name} - ${pick(random, SHADES).name}`)
    : []
  return {
    id: code,
    code,
    slug: slugify(`${brand.name} ${name} ${code}`),
    // Reference site shows a creator's ad number on products a creator has promoted.
    adNumber: celebritySlugs.length ? between(random, 600, 19800) : null,
    sku: `${category.slug.slice(0, 2).toUpperCase()}-${String(code).padStart(8, '0')}`,
    name,
    brandSlug: brand.slug,
    categorySlug: category.slug,
    subSlug: sub?.slug ?? null,
    leafSlug: leaf?.slug ?? null,
    kind: isSet ? 'set' : kind,
    baseKind: kind,
    color: shade?.hex ?? pick(random, SHADES).hex,
    accent: pick(random, SHADES).hex,
    price,
    oldPrice: discount ? roundToQuarter(price / (1 - discount / 100)) : null,
    discount,
    exclusive: random() < (celebritySlugs.length ? 0.85 : brand.group === 'kse' ? 0.3 : 0.1),
    isSet,
    pieces,
    includes,
    shades: shade ? [shade, ...SHADES.filter(other => other !== shade).slice(0, between(random, 2, 11))] : null,
    rating: 4 + Math.round(random() * 10) / 10,
    reviewCount: between(random, 0, 320),
    genders: [gender],
    celebritySlugs,
    popularity: random(),
    newness: index,
  }
}

function generateCatalog() {
  const random = seededRandom('store-catalog-v2')
  const products = []
  const addProducts = (context, count) => {
    for (let item = 0; item < count; item += 1) products.push(buildProduct({ random, ...context, index: products.length }))
  }
  for (const gender of GENDERS) {
    for (const category of categoriesFor(gender)) {
      if (!category.children.length) addProducts({ gender, category, sub: null, leaf: null }, between(random, 10, 16))
      for (const sub of category.children) {
        if (!sub.children.length) addProducts({ gender, category, sub, leaf: null }, between(random, 6, 10))
        for (const leaf of sub.children) addProducts({ gender, category, sub, leaf }, between(random, 2, 4))
      }
    }
  }
  return products
}

const GIFT_CARDS = [10, 25, 50, 100].map(amount => ({
  id: 90000 + amount, code: 90000 + amount, adNumber: null, slug: `egift-card-${amount}-kwd`, sku: `GC-${amount}`,
  name: `eGift Card - ${amount} KWD`, brandSlug: null, categorySlug: 'gift-card', subSlug: 'egift-cards', leafSlug: null,
  kind: 'giftcard', baseKind: 'giftcard', color: '#111', accent: '#b19a45', price: amount, oldPrice: null, discount: 0,
  exclusive: false, isSet: false, pieces: 0, includes: [], shades: null, rating: 5, reviewCount: 0,
  genders: ['women', 'men'], celebritySlugs: [], popularity: 0, newness: 0, hidden: true,
}))

export const PRODUCTS = [...generateCatalog(), ...GIFT_CARDS]
export const GIFT_CARD_PRODUCTS = GIFT_CARDS

const PRODUCT_BY_SLUG = new Map(PRODUCTS.map(product => [product.slug, product]))
const PRODUCT_BY_ID = new Map(PRODUCTS.map(product => [product.id, product]))
export const getProduct = slug => PRODUCT_BY_SLUG.get(slug)
export const getProductById = id => PRODUCT_BY_ID.get(id)

export const productsFor = gender =>
  PRODUCTS.filter(product => !product.hidden && product.genders.includes(gender))
