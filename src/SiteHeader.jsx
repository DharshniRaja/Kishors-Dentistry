import AboutDropdown from './AboutDropdown'
import ServicesDropdown from './ServicesDropdown'
import kidsZoneLogo from './assets/kids-zone-logo.png'
import kishorsLogo from './assets/kishors-logo.png'
import { getSitePathname, sitePath } from './sitePath.js'
import './SiteHeader.css'

const clinicContacts = [
  { city: 'Bengaluru', phone: '9994840000' },
  { city: 'Chennai', phone: '8122222733' },
  { city: 'Coimbatore', phone: '8122722733' },
  { city: 'Tiruppur', phone: '9361135459' },
]

function SiteHeader() {
  const currentPath = getSitePathname()
  const isHomePage = currentPath === '/'

  return (
    <header className="site-parent-header">
      <div className="site-parent-contact-strip">
        <div className="site-parent-contacts" aria-label="Clinic phone numbers">
          {clinicContacts.map(({ city, phone }) => (
            <a className="site-parent-location" href={`tel:${phone}`} key={city}>
              <span className="site-parent-phone-icon" aria-hidden="true">☎</span>
              <span className="site-parent-location-copy">
                <small>{city}</small>
                <strong>{phone}</strong>
              </span>
            </a>
          ))}
        </div>
        <a className="site-parent-appointment" href={sitePath('/contact/')}>
          <span>Book an</span>
          <span>Appointment</span>
        </a>
      </div>

      <nav className="site-parent-navigation" aria-label="Main navigation">
        <a className="site-parent-brand" href={sitePath('/')} aria-label="Dr. Kishor’s Dentistry home">
          <img src={kishorsLogo} alt="Dr. Kishor’s Dentistry" />
        </a>
        <div className="site-parent-nav-links">
          <a href={sitePath('/')} aria-current={isHomePage ? 'page' : undefined}>Home</a>
          <a href={sitePath('/kids-zone/')} aria-current={currentPath === '/kids-zone' ? 'page' : undefined}>Kids Zone</a>
          <a href={sitePath('/invisalign/')} aria-current={currentPath === '/invisalign' ? 'page' : undefined}>Invisalign</a>
          <ServicesDropdown />
          <a href={sitePath('/awards-achievements/')} aria-current={currentPath === '/awards-achievements' ? 'page' : undefined}>Awards &amp; Achievements</a>
          <AboutDropdown />
          <a href={isHomePage ? '#testimonials' : sitePath('/#testimonials')}>Testimonials</a>
          <a href={sitePath('/contact/')} aria-current={currentPath === '/contact' ? 'page' : undefined}>Contact</a>
        </div>
        <a className="site-parent-kids-brand" href={sitePath('/kids-zone/')} aria-label="Dr. Kishor’s Kids Zone">
          <img src={kidsZoneLogo} alt="Dr. Kishor’s Kids Zone" />
        </a>
      </nav>
    </header>
  )
}

export default SiteHeader
