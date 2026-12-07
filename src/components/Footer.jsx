import { Link } from 'react-router-dom'
import { useGender } from './Bits'
import { STORE_NAME, STORE_NAME_UPPER } from '../data/brand'

export default function Footer() {
  const gender = useGender()
  const columns = [
    { title: "WHAT'S HOT", links: [['Exclusive', 'exclusive'], ['Sets & Mini Kits', 'sets-mini-kits'], ['Korea Town', 'c/korea-town'], ['Brands', 'brands']] },
    { title: 'COMPANY INFORMATION', links: [['About Us'], ['Careers'], ['Privacy Policy'], ['Terms & Conditions']] },
    { title: 'HELP CENTER', links: [['Contact Us'], ['Shipping & Delivery'], ['Returns'], ['FAQ']] },
  ]
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        {columns.map(column => (
          <div key={column.title}>
            <h4>{column.title}</h4>
            <ul>
              {column.links.map(([label, path]) => (
                <li key={label}>{path ? <Link to={`/${gender}/${path}`}>{label}</Link> : <span>{label}</span>}</li>
              ))}
            </ul>
          </div>
        ))}
        <div>
          <h4>EXPERIENCE {STORE_NAME_UPPER} APP ON MOBILE</h4>
          <div className="store-badges"><span>App Store</span><span>Google Play</span></div>
        </div>
      </div>
      <div className="footer-bottom">
        Copyright © 2026 {STORE_NAME} · Demo project, not affiliated with any retailer
      </div>
    </footer>
  )
}
