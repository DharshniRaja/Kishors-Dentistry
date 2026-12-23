import { useEffect } from 'react'
import './Contact.css'
import SiteHeader from './SiteHeader'
import footerDentistryLogo from './assets/footer-dentistry-logo.png'
import footerKidsZoneLogo from './assets/footer-kids-zone-logo.png'
import { sitePath } from './sitePath.js'

const currentYear = new Date().getFullYear()

const clinics = [
  {
    city: 'Bengaluru',
    phone: '9994840000',
    address: '1st Floor, No.36, TVS Signal, above Titan World, 6th Block, Koramangala, Bengaluru, Karnataka 560034',
    map: 'https://maps.app.goo.gl/uHH5w6Tuhqf99D3X6',
  },
  {
    city: 'Chennai',
    phone: '8122222733',
    address: 'BMS Complex, Plot No 9, near Harleys Rd, opposite Buhari Hotel, Kilpauk, Chennai, Tamil Nadu – 600010.',
    map: 'https://maps.app.goo.gl/AVyLZ8RTexySkMtt5',
  },
  {
    city: 'Coimbatore',
    phone: '8122722733',
    address: 'Third Floor, LTL Building, Avinashi Rd, near LTL Building, Peelamedu West, Civil Aerodrome Post, Coimbatore, Tamil Nadu 641004',
    map: 'https://maps.app.goo.gl/cwyUAfEfQYeHpVYG6',
  },
  {
    city: 'Tiruppur',
    phone: '9361135459',
    address: 'No-541, 543/338-34, 1st floor, Aadhaar Hospital, Opp to KR Bakes, Puspha Theatre Bus stop, Tiruppur – 641602.',
    map: 'https://maps.app.goo.gl/z16dhviwzijMbZpB7',
  },
]

function ContactForm() {
  function handleSubmit(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const name = String(formData.get('name') ?? '').trim()
    const phone = String(formData.get('phone') ?? '').trim()
    const location = String(formData.get('location') ?? '')
    const message = String(formData.get('message') ?? '').trim()
    const subject = encodeURIComponent(`Appointment request - ${name}`)
    const body = encodeURIComponent(
      `Name: ${name}\nPhone: ${phone}\nLocation: ${location}\n\nMessage:\n${message || 'No message provided.'}`,
    )
    window.location.href = `mailto:drkishorsdentistry@gmail.com?subject=${subject}&body=${body}`
  }

  return (
    <form className="contact-booking-form" onSubmit={handleSubmit}>
      <h2>Book Your Appointments</h2>
      <div className="contact-form-fields">
        <label>
          <span className="contact-visually-hidden">Name</span>
          <input name="name" placeholder="Name" autoComplete="name" required />
        </label>
        <label>
          <span className="contact-visually-hidden">Phone Number</span>
          <input name="phone" type="tel" placeholder="Phone Number" autoComplete="tel" pattern="[0-9\s+-]{10,15}" required />
        </label>
        <label className="contact-form-full">
          <span className="contact-visually-hidden">Location</span>
          <select name="location" defaultValue="" required>
            <option value="" disabled>Location</option>
            <option value="Bangalore">Bangalore</option>
            <option value="Chennai">Chennai</option>
            <option value="Coimbatore">Coimbatore</option>
            <option value="Tiruppur">Tiruppur</option>
          </select>
        </label>
        <label className="contact-form-full">
          <span className="contact-visually-hidden">Message</span>
          <textarea name="message" placeholder="Message" rows="5" />
        </label>
      </div>
      <button type="submit">Book an Appointment</button>
      <p className="contact-form-note">Your email app will open with your appointment request ready to send.</p>
    </form>
  )
}

function ContactFooter({ year }) {
  return (
    <footer className="contact-footer">
      <div className="contact-footer-main">
        <div className="contact-footer-brands">
          <a href={sitePath('/')} aria-label="Dr. Kishor’s Dentistry home"><img src={footerDentistryLogo} alt="Dr. Kishor’s Dentistry" /></a>
          <span aria-hidden="true" />
          <a href={sitePath('/kids-zone/')} aria-label="Kids Zone"><img src={footerKidsZoneLogo} alt="Dr. Kishor’s Kids Zone" /></a>
        </div>
        <div className="contact-footer-clinics">
          {clinics.map(({ city, address, phone, map }) => (
            <article key={city}>
              <h2>DR. KISHOR&apos;S DENTISTRY - {city.toUpperCase()}</h2>
              <p>{address}</p>
              <a href={`tel:${phone}`}>Call: {phone}</a>
              <a href={map} target="_blank" rel="noreferrer">Map Location</a>
            </article>
          ))}
        </div>
        <div className="contact-footer-bottom-links">
          <section>
            <h2>QUICK LINKS</h2>
            <a href={sitePath('/')}>Home</a>
            <a href={sitePath('/awards-achievements/')}>Awards &amp; Achievements</a>
            <a href={sitePath('/contact/')}>Contact Us</a>
          </section>
          <section>
            <h2>OPENING HOURS</h2>
            <p>We’re open all days</p>
            <p>9:30 AM – 8:00 PM (Including Sunday)</p>
          </section>
          <section>
            <h2>CONTACT US</h2>
            <a href="mailto:drkishorsdentistry@gmail.com">drkishorsdentistry@gmail.com</a>
            <a href="tel:+918122722733">+91 8122722733</a>
          </section>
        </div>
      </div>
      <div className="contact-footer-copyright">Copyright © {year} Dr. Kishor’s Dentistry</div>
    </footer>
  )
}

function Contact() {
  useEffect(() => {
    document.title = 'Contact - Dr. Kishor’s Dentistry'
    const description = document.querySelector('meta[name="description"]')
    description?.setAttribute('content', 'Contact Dr. Kishor’s Dentistry to book an appointment at our Bengaluru, Chennai, Coimbatore, or Tiruppur dental clinic.')
  }, [])

  return (
    <div className="contact-page">
      <SiteHeader />
      <main>
        <section className="contact-hero" aria-labelledby="contact-page-title">
          <p>Welcome to Dr. Kishor’s Dentistry</p>
          <h1 id="contact-page-title">Your Trusted Dental Clinic</h1>
        </section>
        <section className="contact-booking-section" aria-label="Book an appointment">
          <ContactForm />
          <div className="contact-clinic-cards">
            {clinics.map(({ city, address, phone, map }) => (
              <article className="contact-clinic-card" key={city}>
                <span className="contact-map-pin" aria-hidden="true">
                  <svg viewBox="0 0 24 24" focusable="false">
                    <path d="M12 21s7-6.1 7-12a7 7 0 1 0-14 0c0 5.9 7 12 7 12Z" />
                    <circle cx="12" cy="9" r="2.4" />
                  </svg>
                </span>
                <p className="contact-clinic-city">{city}</p>
                <p className="contact-clinic-address">{address}</p>
                <a href={`tel:${phone}`}>Call: {phone}</a>
                <a href={map} target="_blank" rel="noreferrer">Map Location</a>
              </article>
            ))}
          </div>
        </section>
        <section className="contact-map-section" aria-labelledby="contact-map-title">
          <div className="contact-map-copy">
            <h2 id="contact-map-title">Find Dr. Kishor&apos;s Dentistry Near You</h2>
            <span className="contact-heading-rule" />
            <p>Discover Dr. Kishor’s Dentistry locations offering advanced dental care, braces treatment, Invisalign, and child-friendly dental services at the Best Pediatric Dental and Orthodontic Center in India.</p>
            <a href="mailto:drkishorsdentistry@gmail.com"><span aria-hidden="true">✉</span> Mail: drkishorsdentistry@gmail.com</a>
            <p><span aria-hidden="true">◷</span> Opening Hours: 09:30 AM – 8:00 PM (Including Sunday)</p>
          </div>
          <div className="contact-map-frame" aria-label="Map of Dr. Kishor’s Dentistry clinic locations">
            <iframe
              title="Dr. Kishor’s Dentistry clinic locations"
              src="https://www.google.com/maps/d/embed?mid=1STMvnaO1QaTL7niyG4znox98B7PkbKA&ehbc=2E312F"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </section>
      </main>
      <ContactFooter year={currentYear} />
      <a className="contact-floating-call" href="tel:9994840000" aria-label="Call Dr. Kishor’s Dentistry">☎</a>
    </div>
  )
}

export default Contact
