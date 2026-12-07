import { slugify } from '../lib/util'

const node = (name, children = [], extra = {}) => ({
  name,
  slug: slugify(name),
  ...extra,
  children: children.map(child => (typeof child === 'string' ? node(child) : child)),
})
const giftSet = name => node(name, [], { isSet: true })
const BOTH = ['women', 'men']

export const CATEGORIES = [
  node('Makeup', [
    node('Face', ['Foundation', 'BB & CC Cream', 'Face Primer', 'Blush & Tint', 'Setting Spray & Powder', 'Concealer', 'Color Corrector', 'Highlighter & Contour']),
    node('Eyes', ['Mascara', 'Eyebrows', 'Eye Liner', 'Eye Shadow', 'Eye Primer']),
    node('Lips', ['Lipstick', 'Lip Gloss', 'Lip Liner', 'Lip Balm']),
    node('Nails', ['Nail Polish', 'Nail Care', 'Nail Tools']),
    node('Eyelashes', ['False Lashes', 'Lash Glue', 'Lash Serum']),
    node('Brushes & Accessories', ['Brushes', 'Sponges', 'Makeup Bags']),
    node('Makeup Palettes', ['Face Palettes', 'Eye Palettes']),
    giftSet('Makeup Value Gift Sets'),
  ], { genders: ['women'] }),
  node('Korea Town', [
    node('Makeup', ['Cushion Foundation', 'Lip Tint', 'Eye Shadow']),
    node('Skin Care', ['Face Masks', 'Sheet Masks', 'Scrubs & Exfoliators', 'Face Wash & Cleansers', 'Make Up Removers', 'Toners']),
    node('Bath & Body', ['Body Wash', 'Body Lotion']),
    node('Hair Care', ['Hair Shampoo', 'Hair Treatment']),
    giftSet('Sets & Mini Kits'),
  ], { genders: BOTH }),
  node('Skin Care', [
    node('Moisturizers', ['Day Cream', 'Night Cream', 'Face Oil']),
    node('Cleansers', ['Face Wash', 'Micellar Water', 'Cleansing Balm']),
    node('Treatments & Masks', ['Serums', 'Face Masks', 'Exfoliators']),
    node('Eye Care', ['Eye Cream', 'Eye Patches']),
    node('Sun Care & Tan', ['Face Sunscreen', 'Self Tan']),
    node('Lip Care', ['Lip Balm', 'Lip Scrub']),
    node('Skin Care Tools', ['Face Rollers', 'Cleansing Devices']),
    giftSet('Skin Care Value Gift Sets'),
  ], { genders: BOTH }),
  node('Niche Fragrances', ['Women Perfume', 'Men Perfume', 'Unisex Perfume', 'Hair Mist', 'Body Mist', 'Home Scents', giftSet('Niche Gift Sets')], { genders: BOTH }),
  node('Arabic Fragrances', ['Perfumes', 'Oud & Dehn Al Oud', 'Bakhoor & Incense', 'Hair Mist', 'Body Mist', giftSet('Arabic Gift Sets')], { genders: BOTH }),
  node('International Fragrances', ['Women Perfume', 'Men Perfume', 'Unisex Perfume', giftSet('Fragrance Gift Sets')], { genders: BOTH }),
  node('Hair', [
    node('Hair Care', ['Hair Shampoo', 'Hair Conditioner', 'Hair Serum', 'Hair Oil', 'Hair Mask', 'Hair Treatment']),
    node('Hair Styling', ['Hair Spray', 'Styling Cream']),
    node('Hair Color', ['Hair Dye', 'Root Touch Up']),
    node('Hair Tools', ['Hair Dryers', 'Straighteners', 'Hair Brushes']),
    giftSet('Hair Value Gift Sets'),
  ], { genders: BOTH }),
  node('Bath & Body', [
    node('Bath & Shower', ['Body Wash & Shower Gel', 'Body Scrubs & Exfoliators', 'Bath Bombs & Salts', 'Soap', 'Shower Accessories']),
    node('Body Care', ['Body Oil', 'Deodorant', 'Hair Removal']),
    node('Hands & Feet', ['Handwash', 'Hand Care', 'Foot Care', 'Manicure & Pedicure', 'Nail Care']),
    node('Body Moisturizers', ['Body Lotion', 'Body Butter', 'Body Cream']),
    node('Mom & Baby', ['Baby Care', 'Mom Care']),
    giftSet('Bath & Body Value Gift Sets'),
  ], { genders: BOTH }),
  node('Eyewear', ['Sunglasses', 'Eyeglasses', 'Contact Lenses'], { genders: BOTH }),
  node('Grooming', ['Shaving', 'Beard Care', 'Grooming Tools', giftSet('Grooming Gift Sets')], { genders: ['men'] }),
  node('Apparel', ['Dresses', 'Abayas', 'Tops', 'T-Shirts'], { genders: BOTH }),
  node('Footwear', ['Sneakers', 'Sandals', 'Heels'], { genders: BOTH }),
  node('Sports', ['Activewear', 'Sports Accessories'], { genders: BOTH }),
  node('Derma Beauty', ['Acne Care', 'Sensitive Skin', 'Anti-Aging'], { genders: BOTH }),
  node('Electronics', ['Beauty Devices', 'Headphones'], { genders: BOTH }),
  node('Home & Living', ['Candles', 'Diffusers'], { genders: BOTH }),
]

const BAR_ORDER = {
  women: ['makeup', 'korea-town', 'skin-care', 'niche-fragrances', 'arabic-fragrances', 'international-fragrances', 'hair', 'bath-and-body', 'eyewear'],
  men: ['grooming', 'skin-care', 'niche-fragrances', 'arabic-fragrances', 'international-fragrances', 'hair', 'korea-town', 'eyewear', 'footwear'],
}

const CATEGORY_BY_SLUG = new Map(CATEGORIES.map(category => [category.slug, category]))

export const getCategory = slug => CATEGORY_BY_SLUG.get(slug)
export const categoriesFor = gender => CATEGORIES.filter(category => category.genders.includes(gender))
export const barCategoriesFor = gender => BAR_ORDER[gender].map(getCategory)

export function findCategoryPath(categorySlug, subSlug, leafSlug) {
  const category = getCategory(categorySlug)
  const sub = subSlug ? category?.children.find(child => child.slug === subSlug) : null
  const leaf = leafSlug ? sub?.children.find(child => child.slug === leafSlug) : null
  return { category, sub, leaf }
}

export const categoryUrl = (gender, ...slugs) => `/${gender}/c/${slugs.filter(Boolean).join('/')}`
