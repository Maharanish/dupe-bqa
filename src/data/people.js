import { slugify } from '../lib/util'

// Fictional celebrity / influencer storefronts.
const CELEBRITY_ROWS = [
  ['Aya Boutique', 'photo'], ['Bayan Boutique', 'photo'], ['Dalia Life Boutique', 'photo'], ['Brightlane', 'logo'],
  ['Fajer Boutique', 'photo'], ['Glowwithhala', 'logo'], ['Jana Picks', 'photo'], ['Lamia Boutique', 'photo'],
  ['Mira Atelier', 'logo'], ['Noura Beauty', 'photo'], ['Ola Boutique', 'photo'], ['Reem Edit', 'logo'],
  ['Sara K Boutique', 'photo'], ['Twins 97', 'photo'], ['Yasmin Studio', 'photo'], ['Zahra Glam', 'logo'],
]

const TONES = ['#d8cfc6', '#c9bdb4', '#e3d7cf', '#bfb3aa', '#d2c4bc', '#e8ded7']

export const CELEBRITIES = CELEBRITY_ROWS.map(([name, style], index) => ({
  name,
  slug: slugify(name),
  style,
  tone: TONES[index % TONES.length],
  initials: name.split(' ').map(word => word[0]).join('').slice(0, 2).toUpperCase(),
}))

const CELEBRITY_BY_SLUG = new Map(CELEBRITIES.map(celebrity => [celebrity.slug, celebrity]))
export const getCelebrity = slug => CELEBRITY_BY_SLUG.get(slug)

const VIDEO_ROWS = [
  ['National Day Glam with Aya', 'aya-boutique', '2:37', '#8fd3b6'],
  ['Everyday Skin Routine', 'noura-beauty', '4:12', '#f1c6c6'],
  ['Full Glam in 10 Minutes', 'lamia-boutique', '6:05', '#d8c3a5'],
  ['Oud Layering Guide', 'reem-edit', '3:20', '#5b4636'],
  ['Korean Glass Skin Steps', 'mira-atelier', '5:44', '#c9e4f5'],
  ['Soft Bridal Look', 'fajer-boutique', '7:18', '#efe0d6'],
  ['Summer Body Care Edit', 'jana-picks', '3:02', '#f6d9a8'],
  ['Hair Mask Night Routine', 'twins-97', '2:58', '#bcd4c4'],
]

export const VIDEOS = VIDEO_ROWS.map(([title, celebritySlug, duration, color]) => ({
  title,
  slug: slugify(title),
  celebritySlug,
  duration,
  color,
}))

export const getVideo = slug => VIDEOS.find(video => video.slug === slug)
