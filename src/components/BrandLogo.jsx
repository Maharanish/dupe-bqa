// Typographic logo tile; style varies per brand to mimic a wall of different brand marks.
export default function BrandLogo({ brand }) {
  return (
    <span className={`brand-logo brand-logo--${brand.logoStyle}`}>
      {brand.logoStyle === 'spaced' ? brand.name.toUpperCase() : brand.name}
    </span>
  )
}
