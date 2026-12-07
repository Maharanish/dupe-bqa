import { hashString, slugify, sortAlphabetically } from '../lib/util'

// Fictional brand names. Group decides where a brand appears: Global, KSE (local Kuwaiti) or Korea.
const BRAND_ROWS = {
  global: [
    '9th Avenue Lab', 'Aurelle', 'Belmora', 'Cendre Paris', 'Dovetail Beauty', 'Elarine', 'Fiora Milano',
    'Glaze Lab', 'Halcyon', 'Iris & Ivy', 'Juniper Row', 'Kaleo', 'Lumiere Nord', 'Maison Verel',
    'Noctis', 'Orla Rose', 'Petal Theory', 'Quill & Co', 'Rivelle', 'Solenne', 'Terra Bloom',
    'Umbra', 'Velour Studio', 'Wren', 'Xylia', 'Yara Atelier', 'Zephyr Skin',
  ],
  kse: [
    '3inaya', '5ala Beauty', 'Al Dana Perfumes', 'Bint Al Bahar', 'Dar Al Oud', 'Farah Collection',
    'Ghala Cosmetics', 'Hessa Studio', 'Jood Makeup', 'Lulwa Beauty', 'Mawj', 'Noor Atelier',
    'Oud Al Sabah', 'Qamar', 'Rimas Boutique', 'Shahd', 'Taiba Scents', 'Wasmiya', 'Zain Al Oud',
  ],
  korea: [
    'Aqua Haneul', 'Bom Bit', 'Byeol Cosmetics', 'Cheong Skin', 'Dalbit Lab', 'Ijo Beauty',
    'Jeju Mist Lab', 'Kkot Garden', 'Mul Glow', 'Namu Pure', 'Sora Seoul', 'Yeoreum',
  ],
}

export const BRAND_GROUPS = [
  { key: 'global', label: 'Global' },
  { key: 'kse', label: 'KSE' },
  { key: 'korea', label: 'Korea' },
]

const LOGO_STYLES = ['serif', 'script', 'bold', 'spaced', 'boxed', 'light']

export const BRANDS = sortAlphabetically(
  Object.entries(BRAND_ROWS).flatMap(([group, names]) =>
    names.map(name => ({
      name,
      slug: slugify(name),
      group,
      logoStyle: LOGO_STYLES[hashString(name) % LOGO_STYLES.length],
      featured: hashString(`${name}-featured`) % 4 === 0,
    }))),
)

const BRAND_BY_SLUG = new Map(BRANDS.map(brand => [brand.slug, brand]))
export const getBrand = slug => BRAND_BY_SLUG.get(slug)
export const brandsInGroup = group => BRANDS.filter(brand => brand.group === group)

export const brandInitial = brand => (/^[a-z]/i.test(brand.name) ? brand.name[0].toUpperCase() : '#')
