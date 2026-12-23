import './ServicesDropdown.css'

const services = [
  { label: 'Invisalign', href: '/invisalign/' },
  { label: 'Implants', href: '/dental-implants/' },
  { label: 'Braces', href: '/services/braces/' },
  { label: 'Root Canal Treatment', href: '/services/root-canal-treatment/' },
  { label: 'Dentures', href: '/services/dentures/' },
  { label: 'Crown & bridge', href: '/crown-bridge/' },
  { label: 'Laser Dentistry', href: '/services/laser-dentistry/' },
  { label: 'Tooth Extraction', href: '/services/tooth-removal-extraction/' },
]

function ServicesDropdown({ className }) {
  return (
    <div className="site-service-item">
      <button className={`site-service-trigger ${className}`} type="button" aria-haspopup="menu">
        Services <span className="site-service-chevron" aria-hidden="true" />
      </button>
      <ul className="site-service-menu" role="menu" aria-label="Dental services">
        {services.map(({ label, href: serviceHref }) => (
          <li key={label} role="none">
            <a className="site-service-link" role="menuitem" href={serviceHref}>{label}</a>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default ServicesDropdown
