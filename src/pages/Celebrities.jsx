import { useState } from 'react'
import { CELEBRITIES } from '../data/people'
import { Breadcrumbs, useGender } from '../components/Bits'
import CelebrityTile from '../components/CelebrityTile'
import { SearchIcon } from '../components/Icons'

export default function Celebrities() {
  const gender = useGender()
  const [term, setTerm] = useState('')
  const visible = CELEBRITIES.filter(celebrity => celebrity.name.toLowerCase().includes(term.toLowerCase()))
  return (
    <div className="celebrities-page">
      <Breadcrumbs crumbs={[{ label: 'Home', to: `/${gender}` }, { label: gender === 'men' ? 'Men' : 'Women', to: `/${gender}` }, { label: 'Celebrities' }]} />
      <div className="container">
        <div className="page-head">
          <h1 className="listing-title">Celebrities</h1>
          <label className="brand-search">
            <input value={term} onChange={event => setTerm(event.target.value)} placeholder="Search by celebrity" />
            <SearchIcon size={18} />
          </label>
        </div>
        <div className="celebrity-grid">{visible.map(celebrity => <CelebrityTile key={celebrity.slug} celebrity={celebrity} />)}</div>
      </div>
    </div>
  )
}
