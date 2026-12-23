import { useEffect } from 'react'
import './Invisalign.css'
import SiteHeader from './SiteHeader'
import footerDentistryLogo from './assets/footer-dentistry-logo.png'
import footerKidsZoneLogo from './assets/footer-kids-zone-logo.png'
import heroImage from './assets/invisalign-page-hero.png'
import centerImage from './assets/invisalign-center.jpg'
import pricingImage from './assets/invisalign-pricing.jpg'
import plansBackground from './assets/invisalign-plans-bg.png'
import consultationBackground from './assets/invisalign-consultation-bg.png'
import benefitsImage from './assets/invisalign-benefits.png'
import { sitePath } from './sitePath.js'

const locations = [
  { city: 'Bengaluru', phone: '9994840000', address: '1st Floor, No.36, TVS Signal, above Titan World, 6th Block, Koramangala, Bengaluru, Karnataka 560034', map: 'https://maps.app.goo.gl/uHH5w6Tuhqf99D3X6' },
  { city: 'Chennai', phone: '8122222733', address: 'BMS Complex, Plot No 9, near Harleys Rd, opposite Buhari Hotel, Kilpauk, Chennai, Tamil Nadu – 600010.', map: 'https://maps.app.goo.gl/AVyLZ8RTexySkMtt5' },
  { city: 'Coimbatore', phone: '8122722733', address: 'Third Floor, LTL Building, Avinashi Rd, Peelamedu West, Coimbatore, Tamil Nadu 641004', map: 'https://maps.app.goo.gl/cwyUAfEfQYeHpVYG6' },
  { city: 'Tiruppur', phone: '9361135459', address: 'No-541, 543/338-34, 1st floor, Aadhaar Hospital, Opp to KR Bakes, Puspha Theatre Bus stop, Tiruppur – 641602.', map: 'https://maps.app.goo.gl/z16dhviwzijMbZpB7' },
]

const plans = [
  ['Invisalign Comprehensive', 'Invisalign Comprehensive is the most extensive treatment tier offered by Invisalign, designed for severe or complex orthodontic cases like deep bites, severe crowding, or jaw misalignments.'],
  ['Invisalign First', 'Invisalign First is an early (Phase 1) orthodontic treatment designed specifically for children aged 6 to 10. It uses clear, custom-made aligners to gently guide jaw growth.'],
  ['Invisalign teens', 'Invisalign for teens utilizes clear, removable aligners designed to straighten teeth and fix bites without traditional metal wires or brackets.'],
  ['Invisalign Express', 'Invisalign Express (formerly known as i7) is a fast, cost-effective clear aligner treatment designed for minor orthodontic issues like slight crowding, small gaps, or orthodontic relapse.'],
  ['Invisalign Lite', 'Invisalign Lite is a streamlined, cost-effective clear aligner package designed for mild to moderate orthodontic issues like small gaps or minor crowding.'],
  ['Invisalign Moderate', 'Invisalign Moderate is an orthodontic treatment tier that provides up to 20 sets of aligners, designed to correct mild to moderate spacing or crowding.'],
]

const benefits = [
  'It is invisible and More Comfortable',
  'Allows better Dental Hygiene and fix Dental Problems',
  'Boosts Self Confidence',
  'Fewer Dental Visit',
  'Eat any Food and Drink',
]

function InvisalignFooter() {
  return (
    <footer className="invisalign-footer">
      <div className="invisalign-footer-main">
        <div className="invisalign-footer-brands">
          <a href={sitePath('/')} aria-label="Dr. Kishor’s Dentistry home"><img src={footerDentistryLogo} alt="Dr. Kishor’s Dentistry" /></a>
          <span aria-hidden="true" />
          <a href={sitePath('/kids-zone/')} aria-label="Kids Zone"><img src={footerKidsZoneLogo} alt="Dr. Kishor’s Kids Zone" /></a>
        </div>
        <div className="invisalign-footer-clinics">
          {locations.map(({ city, phone, address, map }) => (
            <article key={city}>
              <h2>DR. KISHOR&apos;S DENTISTRY - {city.toUpperCase()}</h2>
              <p>{address}</p>
              <a href={`tel:${phone}`}>Call: {phone}</a>
              <a href={map} target="_blank" rel="noreferrer">Map Location</a>
            </article>
          ))}
        </div>
        <div className="invisalign-footer-links">
          <section>
            <h2>QUICK LINKS</h2>
            <a href={sitePath('/')}>Home</a><a href={sitePath('/#services')}>Services</a><a href={sitePath('/#testimonials')}>Testimonials</a><a href={sitePath('/contact/')}>Contact Us</a>
          </section>
          <section>
            <h2>OPENING HOURS</h2>
            <p>We’re open all days</p><p>9:30 AM – 8:00 PM</p><span>(Including Sunday)</span>
          </section>
          <section>
            <h2>CONTACT US</h2>
            <a href="tel:+918122722733">+91 8122722733</a>
          </section>
        </div>
      </div>
      <div className="invisalign-footer-bottom">
        <p>Copyright © {new Date().getFullYear()} Dr. Kishor’s Dentistry</p>
        <a href="tel:9994840000" aria-label="Call Dr. Kishor’s Dentistry">☎</a>
      </div>
    </footer>
  )
}

function Invisalign() {
  useEffect(() => {
    document.title = 'Invisible Aligners - Invisalign Treatment | Dr. Kishor’s Dentistry'
    const description = document.querySelector('meta[name="description"]')
    description?.setAttribute('content', 'Discover Invisalign clear aligner treatment and book a consultation at Dr. Kishor’s Dentistry.')

    const page = document.querySelector('.invisalign-page')
    const images = page?.querySelectorAll('.invisalign-scroll-reveal')
    if (!page || !images?.length) return

    page.classList.add('invisalign-motion-ready')

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      images.forEach((image) => image.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.15 })

    images.forEach((image) => observer.observe(image))
    return () => observer.disconnect()
  }, [])

  function goToContact(event) {
    event.preventDefault()
    window.location.assign(sitePath('/contact/'))
  }

  return (
    <main className="invisalign-page">
      <SiteHeader />
      <section className="invisalign-hero" style={{ backgroundImage: `url(${heroImage})` }} aria-label="India’s No. 1 Quadruple DIAMOND Invisalign Centre" />

      <section className="invisalign-stats" aria-label="Our experience">
        {[
          ['35k+', 'Happy Clients', '♟'],
          ['18k+', 'Teeth Alignments', '◈'],
          ['4k+', 'Google Ratings', '★'],
          ['4+', 'Dental Clinics', '⌂'],
          ['45+', 'Dentists', '♙'],
          ['21+', 'Years Experience', '✚'],
        ].map(([value, label, icon]) => (
          <div className="invisalign-stat" key={label}>
            <span className="invisalign-stat-icon" aria-hidden="true">{icon}</span>
            <span><strong>{value}</strong><small>{label}</small></span>
          </div>
        ))}
      </section>

      <section className="invisalign-feature invisalign-center">
        <div className="invisalign-feature-copy">
          <h1>Invisalign Center</h1>
          <p>Among all Invisalign treatment options, Invisalign Comprehensive is the most advanced and important, as it is capable of correcting severe malocclusions, complex bite problems, dental abnormalities, and jaw-related discrepancies when planned and executed by experienced clinicians.</p>
        </div>
        <img className="invisalign-scroll-reveal invisalign-reveal-right" src={centerImage} alt="Clear Invisalign aligners in their case" loading="lazy" />
      </section>

      <section className="invisalign-feature invisalign-pricing">
        <img className="invisalign-scroll-reveal invisalign-reveal-left" src={pricingImage} alt="Clear invisible aligners on a blue background" loading="lazy" />
        <div className="invisalign-feature-copy">
          <h2>Invisible Aligner Price in India</h2>
          <p>The cost of invisible aligner treatment in India varies widely due to the availability of numerous aligner brands—both international and Indian. While several systems like ClearBite, ClearPath, Spark, Precision Aligners, and ClearCorrect are available, Invisalign® remains the world’s most recognized and original aligner system.</p>
          <p>Because treatment planning, number of aligners, and duration differ for each case, the price of Invisalign treatment in India typically ranges between <strong>₹75,000 and ₹3,25,000</strong>, depending on the complexity of correction and the selected Invisalign plan.</p>
          <a className="invisalign-primary-button" href={sitePath('/contact/')}>Book Appointment</a>
        </div>
      </section>

      <section className="invisalign-plans" style={{ '--plans-image': `url(${plansBackground})` }}>
        <div className="invisalign-plans-heading">
          <h2>Transform Your Smile with Invisalign<sup>®</sup></h2>
          <p>Using advanced digital smile planning and custom-crafted Invisalign aligners, we create personalized treatment plans that deliver predictable, comfortable, and natural-looking results.</p>
        </div>
        <div className="invisalign-plan-grid">
          {plans.map(([title, description]) => (
            <article className="invisalign-plan" key={title}>
              <span className="invisalign-check" aria-hidden="true">✓</span>
              <div><h3>{title}</h3><p>{description}</p></div>
            </article>
          ))}
        </div>
        <div className="invisalign-discover">
          <h2>Discover the Best Invisalign Plan for You</h2>
          <a href={sitePath('/contact/')}>Reach us Now <span aria-hidden="true">→</span></a>
        </div>
      </section>

      <section className="invisalign-consultation" style={{ '--consultation-image': `url(${consultationBackground})` }}>
        <div className="invisalign-consultation-card">
          <div className="invisalign-consultation-copy">
            <p className="invisalign-diamond-label"><span aria-hidden="true">✦</span> India’s No. 1 Quadruple DIAMOND<br /> Invisalign Centre</p>
            <h2>Book Your<br /><em>Dental<br />Consultation</em><br />Today</h2>
            <hr />
            <p>Connect with our expert dental team for personalized treatment plans, advanced smile correction, and world-class dental care tailored to your needs.</p>
          </div>
          <form className="invisalign-booking-form" onSubmit={goToContact}>
            <h3>Book Appointment</h3>
            <div className="invisalign-form-pair">
              <label><span className="visually-hidden">Name</span><input name="name" autoComplete="name" placeholder="Name" required /></label>
              <label><span className="visually-hidden">Email Address</span><input name="email" type="email" autoComplete="email" placeholder="Email Address" required /></label>
            </div>
            <label><span className="visually-hidden">Phone Number</span><input name="phone" type="tel" autoComplete="tel" placeholder="Phone Number" required /></label>
            <label><span className="visually-hidden">City</span>
              <select name="city" defaultValue="" required>
                <option value="" disabled>City</option>
                {locations.map(({ city }) => <option key={city} value={city}>{city}</option>)}
              </select>
            </label>
            <button type="submit">Book Now</button>
          </form>
        </div>
      </section>

      <section className="invisalign-benefits">
        <div className="invisalign-benefits-layout">
          <div className="invisalign-benefits-copy">
            <h2>The teeth you want, minus the interruptions</h2>
            <p>We provide best-in-class Invisalign Treatment. We are the First and only Diamond Invisalign centre in India.</p>
            <p>With the Latest Smart track materials for comfort and result. Feel the difference from start to finish with customized treatment based on years of research and intelligence.</p>
            <h3>Benefits of Invisalign</h3>
            <ul>{benefits.map((benefit) => <li key={benefit}><span aria-hidden="true">✓</span>{benefit}</li>)}</ul>
          </div>
          <img src={benefitsImage} alt="Invisalign clear aligner" loading="lazy" />
        </div>
        <aside className="invisalign-disclaimer">
          <h3>Disclaimer</h3>
          <p>Disclaimer: All content, including text, images, videos, promotional materials, and price details published on the Dr. Kishor’s Dentistry website and social media platforms, is provided for marketing, informational, and educational purposes only and does not constitute medical or dental advice. Patients are advised to consult directly with our qualified dental professionals for a personalized diagnosis, treatment plan, and clinical recommendations based on their individual oral health condition.</p>
        </aside>
      </section>

      <InvisalignFooter />
      <a className="invisalign-floating-call" href="tel:9994840000" aria-label="Call Dr. Kishor’s Dentistry">☎</a>
    </main>
  )
}

export default Invisalign
