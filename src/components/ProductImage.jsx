import { STORE_NAME } from '../data/brand'

// Draws a stylised product illustration so the demo needs no copyrighted photography.
const glass = 'rgba(255,255,255,.55)'

const SHAPES = {
  lipstick: ({ color }) => (<>
    <rect x="80" y="100" width="40" height="70" rx="3" fill="#1d1d1d" /><rect x="80" y="96" width="40" height="8" fill="#c9a85a" />
    <path d="M86 96V62l28-14v48Z" fill={color} /></>),
  perfume: ({ color, accent }) => (<>
    <rect x="86" y="40" width="28" height="22" rx="3" fill="#1d1d1d" /><rect x="92" y="60" width="16" height="10" fill="#c9a85a" />
    <rect x="58" y="70" width="84" height="100" rx="10" fill={color} opacity=".85" /><rect x="66" y="78" width="14" height="84" rx="6" fill={glass} />
    <rect x="80" y="104" width="40" height="34" fill="#fff" opacity=".9" /><rect x="86" y="114" width="28" height="3" fill={accent} /></>),
  pump: ({ color, accent }) => (<>
    <path d="M96 30h22v6h-14v10h-8Z" fill="#2a2a2a" /><rect x="94" y="46" width="12" height="14" fill="#2a2a2a" />
    <rect x="72" y="60" width="56" height="112" rx="12" fill={color} /><rect x="80" y="96" width="40" height="44" rx="2" fill="#fff" opacity=".9" />
    <rect x="86" y="108" width="28" height="4" fill={accent} /><rect x="86" y="118" width="20" height="3" fill="#bbb" /></>),
  tube: ({ color, accent }) => (<>
    <rect x="86" y="140" width="28" height="32" rx="3" fill="#222" /><path d="M78 40h44l-6 100H84Z" fill={color} />
    <rect x="78" y="34" width="44" height="8" fill={accent} /><rect x="90" y="70" width="20" height="40" fill="#fff" opacity=".85" /></>),
  jar: ({ color, accent }) => (<>
    <rect x="56" y="76" width="88" height="26" rx="6" fill={accent} /><rect x="60" y="100" width="80" height="66" rx="10" fill={color} />
    <rect x="76" y="118" width="48" height="26" fill="#fff" opacity=".88" /><rect x="84" y="128" width="32" height="3" fill={accent} /></>),
  palette: ({ color, accent }) => (<>
    <rect x="44" y="62" width="112" height="84" rx="8" fill="#2b2523" />
    {[0, 1, 2, 3, 4, 5].map(index => (
      <rect key={index} x={54 + (index % 3) * 32} y={72 + Math.floor(index / 3) * 34} width="28" height="28" rx="3"
        fill={index % 2 ? color : accent} opacity={1 - index * 0.08} />))}</>),
  mascara: ({ color }) => (<>
    <rect x="92" y="30" width="16" height="66" rx="3" fill="#1d1d1d" /><rect x="90" y="96" width="20" height="76" rx="4" fill={color} />
    <rect x="94" y="110" width="12" height="40" fill="#fff" opacity=".5" /></>),
  pencil: ({ color }) => (<>
    <g transform="rotate(20 100 100)"><rect x="94" y="40" width="12" height="110" fill="#1d1d1d" />
      <path d="M94 40l6-18 6 18Z" fill={color} /><rect x="94" y="140" width="12" height="16" fill="#c9a85a" /></g></>),
  brush: ({ color }) => (<>
    {[-14, 0, 14].map(offset => (
      <g key={offset} transform={`rotate(${offset} 100 170)`}><rect x="96" y="80" width="8" height="90" rx="3" fill={color} />
        <rect x="95" y="70" width="10" height="14" fill="#c9a85a" /><ellipse cx="100" cy="56" rx="10" ry="18" fill="#2a2a2a" /></g>))}</>),
  nail: ({ color }) => (<>
    <rect x="88" y="36" width="24" height="56" rx="4" fill="#1d1d1d" /><rect x="70" y="92" width="60" height="78" rx="14" fill={color} />
    <rect x="80" y="100" width="10" height="60" rx="5" fill={glass} /></>),
  dropper: ({ color, accent }) => (<>
    <ellipse cx="100" cy="40" rx="10" ry="12" fill="#1d1d1d" /><rect x="88" y="50" width="24" height="18" fill="#c9a85a" />
    <rect x="72" y="68" width="56" height="104" rx="10" fill={color} opacity=".9" />
    <rect x="80" y="104" width="40" height="40" fill="#fff" opacity=".9" /><rect x="86" y="116" width="28" height="3" fill={accent} /></>),
  glasses: ({ color }) => (<>
    <circle cx="70" cy="100" r="28" fill={color} opacity=".75" stroke="#1d1d1d" strokeWidth="6" />
    <circle cx="130" cy="100" r="28" fill={color} opacity=".75" stroke="#1d1d1d" strokeWidth="6" />
    <path d="M98 96q2-6 4 0M42 92 24 84M158 92l18-8" stroke="#1d1d1d" strokeWidth="6" fill="none" /></>),
  bar: ({ color, accent }) => (<>
    <rect x="50" y="86" width="100" height="56" rx="18" fill={color} /><rect x="70" y="104" width="60" height="18" rx="9" fill={accent} opacity=".6" /></>),
  device: ({ color }) => (<>
    <path d="M60 70h60a26 26 0 0 1 0 52H96l-6 50H74l4-50H60Z" fill={color} /><circle cx="118" cy="96" r="14" fill="#1d1d1d" /></>),
  shoe: ({ color, accent }) => (<>
    <path d="M30 140c20 0 40-30 60-30 10 0 20 14 40 18s40 6 40 22v10H30Z" fill={color} />
    <rect x="30" y="156" width="140" height="10" rx="4" fill={accent} /></>),
  apparel: ({ color }) => (<>
    <path d="M70 40l-36 26 16 22 14-10v94h72V78l14 10 16-22-36-26c-4 12-16 18-30 18S74 52 70 40Z" fill={color} /></>),
  watch: ({ color }) => (<>
    <rect x="86" y="30" width="28" height="140" rx="8" fill="#2a2a2a" /><circle cx="100" cy="100" r="34" fill="#c9a85a" />
    <circle cx="100" cy="100" r="27" fill={color} /><path d="M100 82v18l12 8" stroke="#fff" strokeWidth="4" fill="none" /></>),
  bag: ({ color, accent }) => (<>
    <path d="M78 76a22 22 0 0 1 44 0" stroke="#2a2a2a" strokeWidth="6" fill="none" />
    <path d="M52 76h96l-8 92H60Z" fill={color} /><rect x="92" y="100" width="16" height="10" rx="2" fill={accent} /></>),
  jewelry: ({ color }) => (<>
    <path d="M60 60q40 70 80 0" stroke="#c9a85a" strokeWidth="5" fill="none" />
    <path d="M100 98l14 18-14 22-14-22Z" fill={color} stroke="#c9a85a" strokeWidth="3" /></>),
  giftcard: () => (<>
    <rect x="30" y="60" width="140" height="86" rx="10" fill="#111" /><text x="100" y="108" fill="#fff" fontFamily="Playfair Display, serif" fontSize="18" textAnchor="middle">{STORE_NAME}</text>
    <text x="100" y="128" fill="#b19a45" fontSize="10" textAnchor="middle" letterSpacing="2">E-GIFT CARD</text></>),
}

function SetArrangement({ product }) {
  const kinds = [product.baseKind === 'set' ? 'jar' : product.baseKind, 'tube', 'dropper']
  return (<>
    <rect x="40" y="70" width="120" height="100" rx="6" fill={product.accent} opacity=".35" />
    {kinds.map((kind, index) => (
      <g key={index} transform={`translate(${-34 + index * 34} ${index === 1 ? -6 : 8}) scale(.72) translate(${38 + index * 4} 40)`}>
        {(SHAPES[kind] ?? SHAPES.tube)({ color: index === 1 ? product.accent : product.color, accent: product.color })}
      </g>))}
  </>)
}

export default function ProductImage({ product, shadeHex, className = '', variant = 0 }) {
  const color = shadeHex ?? product.color
  const draw = SHAPES[product.kind]
  return (
    <svg className={`product-image ${className}`} viewBox="0 0 200 200" role="img" aria-label={product.name}>
      <rect width="200" height="200" fill="#fff" />
      <ellipse cx="100" cy="176" rx="60" ry="6" fill="#000" opacity=".06" />
      <g transform={variant ? `rotate(${variant * 8} 100 110) translate(0 ${variant * 2})` : undefined}>
        {product.kind === 'set' ? <SetArrangement product={product} /> : draw?.({ color, accent: product.accent })}
      </g>
    </svg>
  )
}
