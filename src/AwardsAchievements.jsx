import { useEffect } from 'react'
import './AwardsAchievements.css'
import awardsForum2022 from './assets/awards-forum-2022.jpeg'
import awardsForum2025 from './assets/awards-forum-2025.jpg'
import awardPresentation from './assets/DSC01784-scaled-e1785410746317.webp'
import footerDentistryLogo from './assets/footer-dentistry-logo.png'
import footerKidsZoneLogo from './assets/footer-kids-zone-logo.png'
import SiteHeader from './SiteHeader'
import lifetimeAward from './assets/lifetime-achievement-award.webp'
import newspaperArticle from './assets/WhatsApp-Image-2025-10-06-at-2.54.39-PM-1.webp'
import provider2016 from './assets/invisalign-provider-2016.png'
import provider2017 from './assets/invisalign-provider-2017.png'
import provider2018 from './assets/invisalign-provider-2018.png'
import provider2019 from './assets/invisalign-provider-2019.png'
import provider2020 from './assets/invisalign-provider-2020.png'
import provider2021 from './assets/invisalign-provider-2021.png'
import provider2022 from './assets/invisalign-provider-2022.png'
import provider2023 from './assets/invisalign-provider-2023.png'
import provider2024 from './assets/invisalign-provider-2024.png'
import provider2025 from './assets/invisalign-provider-2025.png'
import useCircularSlider from './useCircularSlider'
import { sitePath } from './sitePath.js'

const currentYear = new Date().getFullYear()

const footerClinics = [
  {
    city: 'Bengaluru',
    address: '1st Floor, No.36, TVS Signal, above Titan World, 6th Block, Koramangala, Bengaluru, Karnataka 560034',
    phone: '9994840000',
    map: 'https://maps.app.goo.gl/uHH5w6Tuhqf99D3X6',
  },
  {
    city: 'Chennai',
    address: 'BMS Complex, Plot No 9, near Harleys Rd, opposite Buhari Hotel, Kilpauk, Chennai, Tamil Nadu – 600010.',
    phone: '+91 8122222733',
    map: 'https://maps.app.goo.gl/AVyLZ8RTexySkMtt5',
  },
  {
    city: 'Coimbatore',
    address: 'Third Floor, LTL Building, Avinashi Rd, near LTL Building, Peelamedu West, Civil Aerodrome Post, Coimbatore, Tamil Nadu 641004',
    phone: '8122722733',
    map: 'https://maps.app.goo.gl/cwyUAfEfQYeHpVYG6',
  },
  {
    city: 'Tiruppur',
    address: 'No-541, 543/338-34, 1st floor, Aadhaar Hospital, Opp to KR Bakes, Puspha Theatre Bus stop, Tiruppur – 641602.',
    phone: '9361135459',
    map: 'https://maps.app.goo.gl/z16dhviwzijMbZpB7',
  },
]

const heroSlides = [
  { src: awardsForum2022, alt: 'Dr. Kishor at the Align India Forum award recognition event' },
  { src: awardsForum2025, alt: 'Dr. Kishor receiving recognition at an Invisalign awards event' },
]

const providers = [
  [2016, provider2016],
  [2017, provider2017],
  [2018, provider2018],
  [2019, provider2019],
  [2020, provider2020],
  [2021, provider2021],
  [2022, provider2022],
  [2023, provider2023],
  [2024, provider2024],
  [2025, provider2025],
]

const annualAwards = [
  [2020, 'Gold'],
  [2021, 'Platinum'],
  [2022, 'Diamond'],
  [2023, 'Diamond'],
  [2024, 'Diamond'],
  [2025, 'Diamond'],
]

function AwardsFooter({ year }) {
  return (
    <footer className="awards-footer">
      <div className="awards-footer-main">
        <div className="awards-footer-brands">
          <a href={sitePath('/')} aria-label="Dr. Kishor’s Dentistry home"><img src={footerDentistryLogo} alt="Dr. Kishor’s Dentistry" /></a>
          <span aria-hidden="true" />
          <a href={sitePath('/kids-zone/')} aria-label="Kids Zone"><img src={footerKidsZoneLogo} alt="Dr. Kishor’s Kids Zone" /></a>
        </div>
        <div className="awards-footer-clinics">
          {footerClinics.map(({ city, address, phone, map }) => (
            <article key={city}>
              <h2>DR. KISHOR&apos;S DENTISTRY - {city.toUpperCase()}</h2>
              <p>{address}</p>
              <a href={`tel:${phone.replace(/\s/g, '')}`}>Call: {phone}</a>
              <a href={map} target="_blank" rel="noreferrer">Map Location</a>
            </article>
          ))}
        </div>
        <div className="awards-footer-details">
          <section aria-labelledby="awards-footer-links-heading">
            <h2 id="awards-footer-links-heading">QUICK LINKS</h2>
            <ul>
              <li><a href={sitePath('/')}>Home</a></li>
              <li><a href={sitePath('/#about')}>About Us</a></li>
              <li><a href={sitePath('/#services')}>Services</a></li>
              <li><a href="https://kishorsdentistry.com/blogs/">Blogs</a></li>
              <li><a href={sitePath('/#testimonials')}>Testimonials</a></li>
              <li><a href="https://kishorsdentistry.com/gallery/">Gallery</a></li>
              <li><a href={sitePath('/contact/')}>Contact Us</a></li>
              <li><a href={sitePath('/awards-achievements/')}>Awards &amp; Achievements</a></li>
            </ul>
          </section>
          <section>
            <h2>OPENING HOURS</h2>
            <h3>Opening Hours</h3>
            <p>We’re open all days</p>
            <p>9:30 AM – 8:00 PM</p>
            <span>(Including Sunday)</span>
          </section>
          <section>
            <h2>CONTACT US</h2>
            <a className="awards-footer-phone" href="tel:+918122722733">+91 8122722733</a>
            <div className="awards-footer-socials" aria-label="Social media">
              <a href="https://www.facebook.com/drkishorsdentistry" aria-label="Facebook">f</a>
              <a href="https://instagram.com/drkishorsdentistry" aria-label="Instagram">◎</a>
              <a href="https://www.youtube.com/@Dr.KishorsDentistry" aria-label="YouTube">▶</a>
            </div>
          </section>
        </div>
      </div>
      <div className="awards-footer-bottom">
        <p>Copyright © {year} Dr. Kishor’s Dentistry</p>
        <a href="tel:9994840000" aria-label="Call Dr. Kishor’s Dentistry">☎</a>
      </div>
    </footer>
  )
}

function AwardsAchievements() {
  const {
    index: heroIndex,
    isSliding: isHeroSliding,
    move: moveHero,
    handleTransitionEnd: handleHeroTransitionEnd,
  } = useCircularSlider(heroSlides.length)
  const {
    index: providerIndex,
    isSliding: isProviderSliding,
    move: moveProviders,
    handleTransitionEnd: handleProviderTransitionEnd,
  } = useCircularSlider(providers.length, 4, 6)

  useEffect(() => {
    document.title = 'Awards & Achievements - Dr. Kishor’s Dentistry'
    const description = document.querySelector('meta[name="description"]')
    description?.setAttribute('content', 'Explore the awards and achievements of Dr. Kishor’s Dentistry, including Invisalign Diamond Provider recognition and the Lifetime Achievement Award.')
  }, [])

  const providerSlides = [...providers.slice(-4), ...providers, ...providers.slice(0, 4)]

  return (
    <main className="awards-page">
      <SiteHeader />
      <section className="awards-hero" aria-label="Awards and recognition">
        <h1>Dr. Kishor’s Dentistry | India’s <span className="awards-india-flag" role="img" aria-label="India flag"><span /></span> No.1 Quadruple Diamond Invisalign Provider (2022-2025)*</h1>
        <div className="awards-hero-carousel">
          <div
            className={`awards-hero-track${isHeroSliding ? ' is-sliding' : ''}`}
            onTransitionEnd={handleHeroTransitionEnd}
            style={{ '--hero-index': heroIndex }}
          >
          {heroSlides.map(({ src, alt }, index) => (
            <div className="awards-hero-slide" key={`${src}-${index}`} aria-hidden={index !== heroIndex}>
                <img src={src} alt={alt} />
              </div>
            ))}
          </div>
          <button type="button" className="awards-slide-button awards-slide-previous" onClick={() => moveHero(-1)} disabled={isHeroSliding} aria-label="Previous award photo">‹</button>
          <button type="button" className="awards-slide-button awards-slide-next" onClick={() => moveHero(1)} disabled={isHeroSliding} aria-label="Next award photo">›</button>
        </div>
        <div className="awards-hero-caption">
          <h2>India’s No.1 Invisalign Centre</h2>
          <p>Dr. Kishor’s Dentistry continues its leadership as India’s No.1 Invisalign Centre, consistently achieving this milestone through in-house clinical excellence for seven consecutive years since 2019.</p>
        </div>
      </section>

      <section className="awards-lifetime">
        <div className="awards-lifetime-content">
          <div className="awards-lifetime-copy">
            <h2>Lifetime Achievement Award</h2>
            <p>Dr. Kishor Kumar, Founder of Dr. Kishor’s Dentistry, stands as the first and only orthodontist in India to be honored with the Lifetime Achievement Award in a Tier-2 city by Align Technology Inc., in recognition of his extraordinary accomplishment in delivering the highest number of Invisalign treatments.</p>
            <p>He has been distinguished as India’s No. 1 Diamond Invisalign Provider for 2022, 2023, 2024, and 2025, a remarkable distinction earned entirely through in-house excellence, without sourcing a single case from external clinics or centers for the past seven consecutive years. Dr. Kishor Kumar continues to set the benchmark and lead the Invisalign landscape in India with unmatched precision, volume, and clinical mastery.</p>
            <a href={sitePath('/invisalign/')}>Know More <span aria-hidden="true">→</span></a>
          </div>
          <img src={lifetimeAward} alt="Lifetime Achievement Award presented by Align Technology to Dr. Kishor Kumar" loading="lazy" />
        </div>
      </section>

      <section className="awards-ministry">
        <div className="awards-ministry-content">
          <img className="awards-article-image" src={newspaperArticle} alt="Newspaper feature about Dr. Kishor’s Dentistry" loading="lazy" />
          <div className="awards-ministry-title">
            <span>Recognition for excellence</span>
            <h2>Ranked the number 1 and best dental clinic by the Ministry of Health</h2>
          </div>
          <img className="awards-recognition-image" src={awardPresentation} alt="Dr. Kishor receiving a dental clinic award" loading="lazy" />
        </div>
      </section>

      <section className="awards-diamond-certificates">
        <div className="awards-section-heading">
          <p>Four consecutive years of distinction</p>
          <h2>Dr. Kishor’s Dentistry | India’s No.1 Quadruple Diamond Invisalign Center (2022-2025)</h2>
        </div>
        <div className="awards-certificate-grid">
          {providers.slice(6).map(([year, image]) => (
            <article key={year}>
              <img src={image} alt={`Invisalign Diamond Provider certificate for ${year}`} loading="lazy" />
              <h3>Top 1 DIAMOND Invisalign Provider in India - {year}</h3>
            </article>
          ))}
        </div>
      </section>

      <section className="awards-provider-history">
        <div className="awards-section-heading">
          <p>Advanced Invisalign treatment by certified orthodontists</p>
          <h2>Dr. Kishor’s Dentistry | India’s No.1 Quadruple Diamond Invisalign Provider (2022-2025)*</h2>
        </div>
        <div className="awards-provider-carousel">
          <button type="button" className="awards-slide-button awards-slide-previous" onClick={() => moveProviders(-1)} disabled={isProviderSliding} aria-label="Previous provider certificates">‹</button>
          <div className="awards-provider-viewport">
            <div
              className={`awards-provider-images${isProviderSliding ? ' is-sliding' : ''}`}
              onTransitionEnd={handleProviderTransitionEnd}
              style={{ '--provider-index': providerIndex }}
            >
              {providerSlides.map(([year, image], index) => (
                <img key={`${year}-${index}`} src={image} alt={`Invisalign Provider certificate ${year}`} loading="lazy" aria-hidden={index < providerIndex || index >= providerIndex + 4} />
              ))}
            </div>
          </div>
          <button type="button" className="awards-slide-button awards-slide-next" onClick={() => moveProviders(1)} disabled={isProviderSliding} aria-label="Next provider certificates">›</button>
        </div>
        <div className="awards-badge-grid">
          {annualAwards.map(([year, level]) => (
            <article className="awards-provider-badge" key={year}>
              <span className="awards-badge-symbol" aria-hidden="true">★</span>
              <p><strong>{year}</strong> <span className={`awards-level-${level.toLowerCase()}`}>{level}</span> Invisalign Provider</p>
            </article>
          ))}
        </div>
      </section>

      <section className="awards-clinic-section">
        <div className="awards-clinic-content">
          <div className="awards-clinic-heading">
            <p>Best Dental Clinic</p>
            <h2>Ranked the number 1 and best dental clinic by the Ministry of Health</h2>
            <a href={sitePath('/#about')}>Discover our clinics <span aria-hidden="true">→</span></a>
          </div>
          <img src={newspaperArticle} alt="Press coverage of Dr. Kishor’s Dentistry" loading="lazy" />
          <img src={awardPresentation} alt="Award presentation recognizing Dr. Kishor’s Dentistry" loading="lazy" />
        </div>
      </section>
      <AwardsFooter year={currentYear} />
      <a className="awards-floating-call" href="tel:9994840000" aria-label="Call Dr. Kishor’s Dentistry">☎</a>
    </main>
  )
}

export default AwardsAchievements
