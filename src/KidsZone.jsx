import { useEffect, useState } from 'react'
import './KidsZone.css'
import SiteHeader from './SiteHeader'
import footerDentistryLogo from './assets/footer-dentistry-logo.png'
import footerKidsZoneLogo from './assets/footer-kids-zone-logo.png'
import childHero from './assets/kids-hero-child.png'
import childOralHealth from './assets/kids-oral-health.png'
import dentistVisit from './assets/kids-dentist-visit.jpeg'
import habitCorrection from './assets/kids-habit-correction.png'
import heroBanner from './assets/kids-hero-banner.png'
import clinicBackground from './assets/kids-clinic-background.jpg'
import technologyBackground from './assets/kids-technology-background.jpg'
import { sitePath } from './sitePath.js'

const treatments = [
  ['Routine Dental Checkups', 'Monitor oral growth and detect concerns early with regular visits.'],
  ['Professional Teeth Cleaning', 'Remove plaque and maintain healthy teeth and gums.'],
  ['Fluoride Treatment', 'Strengthen enamel and reduce the risk of cavities.'],
  ['Dental Sealants', 'Provide long-lasting protection against tooth decay.'],
  ['Tooth-Colored Fillings', 'Restore decayed teeth while maintaining a natural appearance.'],
  ['Pediatric Crowns', 'Protect and strengthen damaged primary teeth.'],
  ['Pulp Therapy', 'Preserve infected or injured baby teeth whenever possible.'],
  ['Tooth Extraction', 'Remove a tooth when restoration is not possible or it affects oral development.'],
  ['Space Maintainers', 'Preserve space after early tooth loss so permanent teeth can erupt correctly.'],
  ['Restorative Pediatric Dentistry', 'Restore function, comfort, and oral health with child-focused care.'],
]

const processSteps = [
  ['Consultation & Oral Examination', 'While performing a detailed examination, the dentist will examine a child’s teeth, gums, bite, and oral development while acquiring information regarding any complaints related to their teeth.'],
  ['Digital Diagnosis', 'Digital X-rays and other diagnostic techniques, whenever needed, will be used for identifying any cavities, infections, or problems facing teeth.'],
  ['Personalized Treatment Plan', 'After making a diagnosis, a specific treatment plan is made according to your child’s needs while explaining to the parents what will be done for treatment.'],
  ['Pediatric Dental Treatment', 'After preparation, the treatment is done using child-friendly techniques and modern technology to ensure a safe and comfortable treatment.'],
  ['Preventive Care & Home Care Guidance', 'In addition to the treatment, the parents will be guided regarding oral hygiene practices and diets for preventing dental problems in the future.'],
  ['Follow-Up Care', 'Subsequent consultations are required to check on the healing process, check on the development, and ensure proper treatment for healthy teeth and gums.'],
]

const faqs = [
  ['How do I book an appointment with a pediatric dentist?', 'Booking an appointment is easy. You can call your nearest Dr. Kishor’s Dentistry clinic or book online through our website to schedule a consultation with an experienced pediatric dentist.'],
  ['How many clinics does Dr. Kishor’s Dentistry have?', 'Dr. Kishor’s Dentistry has 4 multi-specialty dental clinics conveniently located in Coimbatore, Bangalore, Chennai, and Tiruppur, offering comprehensive dental care for patients of all ages.'],
  ['What should I do if I miss my appointment?', 'If you missed your appointment, simply contact your nearest Dr. Kishor’s Dentistry clinic to reschedule at a convenient time. Our team will be happy to help you book your next available appointment.'],
  ['How do you help children feel comfortable during treatment?', 'At Dr. Kishor’s Dentistry, our pediatric dentist team uses gentle communication, child-friendly care, and a calming environment, helping children feel safe and relaxed throughout their dental visit.'],
  ['What types of braces are available for children?', 'In our kids dental clinic, children can get metal braces, ceramic braces, self-ligating braces, or invisible braces depending on the situation.'],
  ['Can crooked teeth affect my child’s oral health?', 'Crooked teeth make cleaning more awkward, and they may raise the chances of cavities, gum disease, chewing troubles, and speech problems.'],
]

const reviews = [
  ['Priya', 'We visited Dr. Kishor’s Dentistry for my child’s Invisalign treatment and felt comfortable from the very first appointment. The doctors explained everything clearly, and now my child smiles more confidently after the treatment.'],
  ['Priyanka', 'Excellent children’s dental care and pediatric dental services — friendly staff, gentle treatment, and a comfortable experience that made my child feel at ease throughout the visit.'],
  ['Rahul K', 'Our positive patient experiences and children’s dental care reviews reflect the gentle, caring, and child-friendly dental services provided at Dr. Kishor’s Dentistry.'],
  ['Sanjay', 'Amazing experience at Dr. Kishor’s Dentistry. From consultation to treatment, everything was handled smoothly. Highly recommended dental clinic in Bengaluru.'],
]

const clinics = [
  {
    city: 'Bengaluru',
    address: '1st Floor, No.36, TVS Signal, above Titan World, 6th Block, Koramangala, Bengaluru, Karnataka 560034',
    phone: '9994840000',
    map: 'https://maps.app.goo.gl/uHH5w6Tuhqf99D3X6',
  },
  {
    city: 'Chennai',
    address: 'BMS Complex, Plot No 9, near Harleys Rd, opposite Buhari Hotel, Kilpauk, Chennai, Tamil Nadu – 600010.',
    phone: '8122222733',
    map: 'https://maps.app.goo.gl/AVyLZ8RTexySkMtt5',
  },
  {
    city: 'Coimbatore',
    address: 'Third Floor, LTL Building, Avinashi Rd, Peelamedu West, Coimbatore, Tamil Nadu 641004',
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

function KidsFooter() {
  return (
    <footer className="site-footer kids-footer">
      <div className="footer-main">
        <div className="footer-brand-row">
          <a href={sitePath('/')} aria-label="Dr. Kishor’s Dentistry home"><img src={footerDentistryLogo} alt="Dr. Kishor’s Dentistry" /></a>
          <span className="footer-brand-divider" aria-hidden="true" />
          <a href={sitePath('/kids-zone/')} aria-label="Kids Zone"><img src={footerKidsZoneLogo} alt="Dr. Kishor’s Kids Zone" /></a>
        </div>
        <div className="footer-clinics">
          {clinics.map(({ city, address, phone, map }) => (
            <article className="footer-clinic" key={city}>
              <h2>DR. KISHOR&apos;S DENTISTRY - {city.toUpperCase()}</h2>
              <p>{address}</p>
              <a href={`tel:${phone}`}>Call: {phone}</a>
              <a href={map} target="_blank" rel="noreferrer">Map Location</a>
            </article>
          ))}
        </div>
        <div className="kids-footer-details">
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
      <div className="footer-bottom">
        <p>Copyright © {new Date().getFullYear()} Dr. Kishor’s Dentistry</p>
        <a href="tel:9994840000" aria-label="Call Dr. Kishor's Dentistry">☎</a>
      </div>
    </footer>
  )
}

function KidsZone() {
  const [activeProcessStep, setActiveProcessStep] = useState(0)
  const [reviewIndex, setReviewIndex] = useState(0)
  const [isReviewPaused, setIsReviewPaused] = useState(false)

  useEffect(() => {
    document.title = 'Pediatric Dental Clinic Near Me | Dr. Kishor’s Dentistry'
    const description = document.querySelector('meta[name="description"]')
    description?.setAttribute('content', 'Gentle pediatric dental care for healthy smiles at Dr. Kishor’s Dentistry. Book a child-friendly dental visit in Bengaluru, Chennai, Coimbatore, or Tiruppur.')
  }, [])

  useEffect(() => {
    if (isReviewPaused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const timer = window.setInterval(() => {
      setReviewIndex((index) => (index + 1) % reviews.length)
    }, 6000)

    return () => window.clearInterval(timer)
  }, [isReviewPaused])

  return (
    <main className="kids-page">
      <SiteHeader />
      <section className="kids-hero">
        <div className="kids-hero-inner">
          <img className="kids-hero-banner" src={heroBanner} alt="Trusted by parents across India for pediatric dental care" fetchPriority="high" />
          <div className="kids-hero-copy">
            <h1>
              Trusted by<br className="kids-desktop-break" />
              parents across<br className="kids-desktop-break" />
              India | 21+ Years<br className="kids-desktop-break" />
              of Pediatric<br className="kids-desktop-break" />
              Dental Care |<br className="kids-desktop-break" />
              Certified &amp;<br className="kids-desktop-break" />
              Experienced<br className="kids-desktop-break" />
              Dentists
            </h1>
            <p>Whether it’s a first check-up, teeth cleaning, or gap management for baby teeth, Dr. Kishor’s Dentistry handles it all with a gentle touch.</p>
            <a className="kids-cta" href={sitePath('/contact/')}>Book an Appointment <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>

      <section className="kids-intro kids-section">
        <div className="kids-intro-row kids-intro-row-first">
          <div className="kids-intro-copy">
            <h2>What is Kids Dentistry?</h2>
            <p>Kids Dentistry (Pediatric Dentistry or Pedodontics) is a dental field which Pediatric Dentistry operates under along with its other names Pediatric Dental Care and Pedodontics and Child Dental Care which together focus on providing oral health services to children between birth and their teenage years.</p>
            <p>The practice focuses on preventive dental care and fast diagnosis and soft dental procedures which create a safe space for children to develop healthy teeth and correct jaw growth and maintain their dental health throughout their entire life.</p>
          </div>
          <img src={childHero} alt="A child enjoying a visit to a pediatric dentist" loading="lazy" />
        </div>
        <div className="kids-intro-row kids-intro-row-second">
          <img src={childOralHealth} alt="Child receiving friendly dental care" loading="lazy" />
          <div className="kids-importance">
            <h2>Why Children’s Oral Health is Important</h2>
            <p>Children need their oral health to function properly because it supports their eating ability while maintaining their speech skills and building their confidence and enabling their full development. Children who receive dental care during their early years will develop proper dental structures while doctors can stop preventable dental illnesses from developing. Baby Teeth (Milk Teeth) exist for a short time but they serve as essential guides for Growing Teeth while they help Growing Jaws and build enough room for permanent teeth to appear properly.</p>
            <ul>
              <li>Enables people to maintain dental health through correct chewing methods, speech development, and nutritional management.</li>
              <li>Supports healthy growth of Growing Teeth and Growing Jaws.</li>
              <li>Helps monitor Dental Development at every stage of childhood.</li>
              <li>Reduces dental decay risks, prevents infections, and helps stop future orthodontic problems.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="kids-signs kids-section">
        <img src={dentistVisit} alt="Child receiving a gentle dental examination" loading="lazy" />
        <div className="kids-signs-copy">
          <h2>Signs You Should Take Your Child to a Pediatric Dentist</h2>
          <p>The initial phase of dental problems becomes simpler to handle when doctors identify them during their first emergence. Children who show Toothaches or Sensitivity or Infections or Facial Swelling or Gum Injuries or any other Dental Problems need to get professional dental care right away.</p>
          <p>Our Pediatric Dentists at Dr. Kishor’s Dentistry have treated thousands of children through their experienced practice which uses gentle methods suitable for kids. Our team works to identify dental problems at their start while we create special treatment plans and preventive strategies which will help children maintain their oral health through all their developmental stages.</p>
        </div>
      </section>

      <section className="kids-treatments kids-section">
        <div className="kids-section-heading">
          <h2>Advanced Pediatric Dental Treatments<br />at Dr. Kishor’s Dentistry</h2>
          <p>At Dr. Kishor’s Dentistry, we provide Advanced Pediatric Dental Treatments tailored to every stage of your child’s oral development. Our experienced pediatric dentists use preventive strategies together with restorative techniques and minimal intervention methods to protect developing teeth, create proper jaw growth, and treat dental problems at their first signs.</p>
        </div>
        <div className="kids-treatment-grid">
          {treatments.map(([title, description], index) => (
            <article className="kids-treatment-card" key={title}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <p><strong>{title}</strong> {description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="kids-nearby" style={{ backgroundImage: `linear-gradient(rgba(14, 25, 30, .18), rgba(14, 25, 30, .18)), url(${clinicBackground})` }}>
        <div className="kids-nearby-panel">
          <h2>Looking for a Dental Clinic Near Me?</h2>
          <p>Looking for trusted pediatric dental care near you? Visit your nearest Dr. Kishor’s Dentistry clinic in Bengaluru, Chennai, Coimbatore, or Tiruppur for compassionate, child-friendly dental care delivered by experienced pediatric dentists.</p>
          <p className="kids-hours">Opening Hours : 9.30 am – 8pm (All Days)</p>
          <a className="kids-nearby-button" href={sitePath('/contact/')}>Book Your Appointment Today <span aria-hidden="true">→</span></a>
        </div>
      </section>

      <section
        className="kids-experience kids-section"
        style={{ backgroundImage: `linear-gradient(rgba(34, 42, 137, 0) 0%, rgba(34, 42, 137, .8) 100%), url(${technologyBackground})` }}
      >
        <div className="kids-experience-copy">
          <h2>A Child-Friendly Dental Experience at Dr. Kishor’s Dentistry</h2>
          <p>Every child deserves dental care. Backed by 21+ years of experience, Dr. Kishor’s Dentistry combines experienced Pediatric Dentists, Child-Friendly Care, and Gentle Kid-Friendly Techniques to provide an Anxiety-Free and Stress-Free dental experience that encourages children to feel comfortable throughout their treatment.</p>
        </div>
        <div className="kids-technology">
          <div className="kids-technology-copy">
            <h2>Advanced Pediatric Dental Technology at Dr. Kishor&apos;s Dentistry</h2>
            <ul>
              <li><strong>Intraoral Digital Scanner – Highly Accurate Digital Impressions</strong><span>Creates highly accurate digital impressions of teeth with no need for traditional impression materials, providing an improved and fast procedure that makes treatment more comfortable even for children.</span></li>
              <li><strong>Intraoral Camera</strong><span>Captures detailed images of your child’s teeth and gums, helping dentists identify concerns early while allowing parents to better understand their child’s oral health.</span></li>
              <li><strong>Digital X-Rays</strong><span>Provides clear, high-quality images for accurate diagnosis of cavities, developing teeth, and other oral conditions with increased efficiency.</span></li>
              <li><strong>Low-Radiation Imaging</strong><span>Advanced imaging technology minimizes radiation exposure while delivering detailed diagnostic images for your child’s safe dental care.</span></li>
              <li><strong>Digital Treatment Planning</strong><span>Achieves precise diagnosis for tailored treatment plans, ensuring optimal, predictable, and child-focused dental care.</span></li>
            </ul>
          </div>
        </div>
      </section>

      <section className="kids-habits kids-section">
        <img src={habitCorrection} alt="Child wearing a dental appliance to guide healthy jaw development" loading="lazy" />
        <div>
          <p className="kids-eyebrow">Guiding growing smiles</p>
          <h2>Habit Correction &amp; Healthy Jaw Development in Children</h2>
          <p>The process of healthy oral development requires early identification of habits which could influence both jaw development and dental positioning. Our dental team at Dr. Kishor’s Dentistry includes 21 years experienced pediatric dentists who work together to help children break destructive oral practices through their initial assessments and individual habit treatment and beginning orthodontic direction.</p>
          <p><strong>Common habits that should be evaluated include:</strong></p>
          <ul>
            <li>Thumb sucking that continues beyond the recommended age.</li>
            <li>Nail biting habits generate unnecessary force which affects the position of teeth and the structure of jaw bones.</li>
            <li>Tongue thrusting can lead to improper tooth placement and developing bite patterns.</li>
            <li>Mouth breathing can influence facial development and dental structures.</li>
            <li>Habit correction encourages healthy oral development.</li>
            <li>Early orthodontic guidance helps dentists monitor dental growth and identify problems at the right time.</li>
          </ul>
        </div>
      </section>

      <section className="kids-process kids-section">
        <div className="kids-section-heading">
          <p className="kids-eyebrow">PROCESS</p>
          <h2>Step-by-Step Pediatric Dental Treatment Process</h2>
        </div>
        <div className="kids-process-tabs" role="tablist" aria-label="Pediatric treatment steps">
          <div className="kids-process-tab-list">
            {processSteps.map(([title], index) => (
              <button
                className={index === activeProcessStep ? 'is-active' : ''}
                id={`kids-process-tab-${index}`}
                key={title}
                type="button"
                role="tab"
                aria-selected={index === activeProcessStep}
                aria-controls="kids-process-panel"
                onClick={() => setActiveProcessStep(index)}
              >
                <span>{index + 1}</span>{title}
              </button>
            ))}
          </div>
          <div className="kids-process-panel" id="kids-process-panel" role="tabpanel" aria-labelledby={`kids-process-tab-${activeProcessStep}`}>
            <span className="kids-process-panel-step">STEP {activeProcessStep + 1}</span>
            <span className="kids-process-panel-watermark">{String(activeProcessStep + 1).padStart(2, '0')}</span>
            <h3>{processSteps[activeProcessStep][0]}</h3>
            <p>{processSteps[activeProcessStep][1]}</p>
            <div className="kids-process-controls">
              <div className="kids-process-dots" aria-label={`Step ${activeProcessStep + 1} of ${processSteps.length}`}>
                {processSteps.map(([title], index) => (
                  <button key={title} type="button" className={index === activeProcessStep ? 'is-active' : ''} aria-label={`Show step ${index + 1}`} onClick={() => setActiveProcessStep(index)} />
                ))}
              </div>
              <button className="kids-process-next" type="button" onClick={() => setActiveProcessStep((activeProcessStep + 1) % processSteps.length)}>Next <span aria-hidden="true">→</span></button>
            </div>
          </div>
        </div>
      </section>

      <section className="kids-reviews kids-section">
        <div className="kids-section-heading">
          <p className="kids-eyebrow">GOOGLE REVIEWS</p>
          <h2>Smiles That Speak for Themselves</h2>
          <p>Thousands of happy patients trust Dr. Kishor&apos;s Dentistry for advanced, comfortable and personalized dental care.</p>
        </div>
        <div className="kids-review-carousel" onMouseEnter={() => setIsReviewPaused(true)} onMouseLeave={() => setIsReviewPaused(false)} onFocusCapture={() => setIsReviewPaused(true)} onBlurCapture={() => setIsReviewPaused(false)}>
          <button type="button" className="kids-review-arrow" aria-label="Previous reviews" onClick={() => setReviewIndex((reviewIndex - 1 + reviews.length) % reviews.length)}>‹</button>
          <div className="kids-review-track">
            {[0, 1, 2].map((offset) => {
              const [name, quote] = reviews[(reviewIndex + offset) % reviews.length]
              return (
                <article className="kids-review-card" key={`${name}-${offset}`}>
                  <div className="kids-review-brand"><span className="kids-google-mark">G</span><strong>Google<br />Reviews</strong><span className="kids-stars" aria-label="5 stars">★★★★★</span></div>
                  <p>{quote}</p>
                  <div className="kids-review-author"><span>{name[0]}</span><strong>{name}</strong></div>
                </article>
              )
            })}
          </div>
          <button type="button" className="kids-review-arrow" aria-label="Next reviews" onClick={() => setReviewIndex((reviewIndex + 1) % reviews.length)}>›</button>
        </div>
      </section>

      <section className="kids-faq kids-section">
        <div className="kids-section-heading">
          <p className="kids-eyebrow">Good to know</p>
          <h2>Frequently Asked Questions About Pediatric Dentistry</h2>
        </div>
        <div className="kids-faq-list">
          {faqs.map(([question, answer], index) => (
            <details key={question} open={index === 0}>
              <summary>{question}<span aria-hidden="true">+</span></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="kids-location-section kids-section" id="kids-locations">
        <div className="kids-location-heading">
          <h2>Find Dr. Kishor’s Dentistry Near You</h2>
          <p>Discover Dr. Kishor’s dentistry’s other locations offering advanced pediatric dental care, braces treatment, Invisalign, and child-friendly dental services at the Best Pediatric Dental and Orthodontic Center in India.</p>
        </div>
        <div className="kids-location-content">
          <iframe
            title="Dr. Kishor’s Dentistry clinic locations"
            src="https://maps.google.com/maps?q=Dr%20Kishor%27s%20Dentistry%20India&t=&z=5&ie=UTF8&iwloc=&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <div className="kids-location-info">
            <strong>Dr. Kishor’s Dentistry</strong>
            <p>Advanced pediatric dental care, braces treatment, Invisalign, and child-friendly dental services.</p>
            <p>Opening Hours: 09:30 AM – 8:00 PM (Including Sunday)</p>
            <a href="mailto:drkishorsdentistry@gmail.com">Mail: drkishorsdentistry@gmail.com</a>
            {clinics.map(({ city, phone }) => <a key={city} href={`tel:${phone}`}>{city}: +91 {phone}</a>)}
          </div>
        </div>
        <p className="kids-disclaimer"><strong>Disclaimer:</strong> All content, including text, images, videos, promotional materials, and price details published on the Dr. Kishor’s Dentistry website and social media platforms, is provided for marketing, informational, and educational purposes only and does not constitute medical or dental advice. Patients are advised to consult directly with our qualified dental professionals for a personalized diagnosis, treatment plan, and clinical recommendations based on their individual oral health condition.</p>
      </section>
      <KidsFooter />
      <a className="kids-floating-call" href="tel:9994840000" aria-label="Call Dr. Kishor’s Dentistry">☎</a>
    </main>
  )
}

export default KidsZone
