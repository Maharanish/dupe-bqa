import { Link, useParams } from 'react-router-dom'
import { formatKwd } from '../lib/util'
import { StarIcon } from './Icons'
import { STORE_NAME } from '../data/brand'

export const useGender = () => {
  const { gender } = useParams()
  return gender === 'men' ? 'men' : 'women'
}

export const Logo = ({ to = '/women' }) => (
  <Link to={to} className="logo" aria-label={`${STORE_NAME} home`}>
    <span className="logo-v">{STORE_NAME[0]}</span>
    <span className="logo-i">{STORE_NAME[1]}<span className="logo-star">✱</span></span>{STORE_NAME.slice(2)}
  </Link>
)

export const PriceBlock = ({ product, large = false }) => (
  <div className={`price-block${large ? ' price-block--large' : ''}`}>
    {product.oldPrice && (
      <div className="price-old-row">
        <span className="price-old">{formatKwd(product.oldPrice)}</span>
        <span className="badge-discount">{product.discount}%</span>
      </div>
    )}
    <div className="price-now">{formatKwd(product.price)}</div>
  </div>
)

export const Stars = ({ rating, size = 16 }) => (
  <span className="stars" aria-label={`${rating} out of 5`}>
    {[1, 2, 3, 4, 5].map(position => (
      <StarIcon key={position} size={size} className={position <= Math.round(rating) ? 'star-on' : 'star-off'} />
    ))}
  </span>
)

export const Breadcrumbs = ({ crumbs }) => (
  <nav className="breadcrumbs" aria-label="Breadcrumb">
    <div className="container">
      {crumbs.map((crumb, index) => {
        const isLast = index === crumbs.length - 1
        return (
          <span key={`${crumb.label}-${index}`} className={isLast ? 'crumb crumb--current' : 'crumb'}>
            {index > 0 && <span className="crumb-sep">/</span>}
            {crumb.to && !isLast ? <Link to={crumb.to}>{crumb.label}</Link> : crumb.label}
          </span>
        )
      })}
    </div>
  </nav>
)

export const QuantityStepper = ({ value, onChange, min = 1 }) => (
  <div className="qty">
    <button type="button" onClick={() => onChange(Math.max(min, value - 1))} aria-label="Decrease quantity">-</button>
    <span>{value}</span>
    <button type="button" onClick={() => onChange(value + 1)} aria-label="Increase quantity">+</button>
  </div>
)

export const SectionHeader = ({ title, to }) => (
  <div className="section-header">
    <h2>{title}</h2>
    {to && <Link to={to} className="view-all">View All</Link>}
  </div>
)
