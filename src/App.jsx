import { useEffect, useState } from 'react'
import './App.css'
import awardPresentation from './assets/DSC01784-scaled-e1785410746317.webp'
import alyaManasa from './assets/Alya-Manasa-1.png'
import anithaSampath from './assets/Anitha-Sampath-1.webp'
import andrea from './assets/Andrea-1.webp'
import andreaNew from './assets/Andrea-New-1.webp'
import awardsWall from './assets/awards-wall.webp'
import chaitraReddy from './assets/Chaitra-Reddy_2-1.webp'
import doctorAkila from './assets/doctor-akila.png'
import doctorDeepaRuth from './assets/doctor-deepa-ruth.jpg'
import doctorGowsalya from './assets/doctor-gowsalya.png'
import doctorHareeshma from './assets/doctor-hareeshma-sudheer.png'
import doctorMadhuparnee from './assets/doctor-madhuparnee.jpg'
import doctorShrenidhi from './assets/doctor-shrenidhi.png'
import doctorSuvetha from './assets/doctor-suvetha-s.png'
import doctorSuwethaRajan from './assets/doctor-suwetha-rajan.jpg'
import footerDentistryLogo from './assets/footer-dentistry-logo.png'
import footerKidsZoneLogo from './assets/footer-kids-zone-logo.png'
import googleReviewsLogo from './assets/google-reviews-logo.png'
import invisalignBanner from './assets/invisalign-banner.webp'
import justdialLogo from './assets/justdial-logo.png'
import kanikaSnekan from './assets/Kanika-Snekan-1.webp'
import lifetimeAward from './assets/lifetime-achievement-award.webp'
import lavanya from './assets/Lavanya-2-1.webp'
import newspaperArticle from './assets/WhatsApp-Image-2025-10-06-at-2.54.39-PM-1.webp'
import poojaVenkat from './assets/Pooja-venkat-1.webp'
import priyankaDeshpande from './assets/Priyanka-2-1.webp'
import serviceBraces from './assets/service-braces.png'
import serviceCrowns from './assets/service-crowns.jpg'
import serviceExtraction from './assets/service-extraction.png'
import serviceImplants from './assets/service-implants.png'
import serviceInvisalign from './assets/service-invisalign.png'
import serviceKidsDentistry from './assets/service-kids-dentistry.png'
import serviceRootCanal from './assets/service-root-canal.png'
import serviceToothDecay from './assets/service-tooth-decay.png'
import serviceWisdomTooth from './assets/service-wisdom-tooth.png'
import reviewsClinicLogo from './assets/reviews-clinic-logo.png'
import SiteHeader from './SiteHeader'
import useCircularSlider from './useCircularSlider'
import technologyConsciousSedation from './assets/technology-conscious-sedation.png'
import technologyIntraoralCamera from './assets/technology-intraoral-camera.png'
import technologyImplantStudio from './assets/technology-implant-studio.png'
import technologyItero from './assets/technology-itero.png'
import technologyLaserGumTreatment from './assets/technology-laser-gum-treatment.png'
import technologyMicroscope from './assets/technology-microscope.png'
import technologyRvg from './assets/technology-rvg.png'
import vjKalyani from './assets/VJ-Kalyani-1.webp'

const footerClinics = [
  {
    city: 'Bengaluru',
    address:
      '1st Floor, No.36, TVS Signal, above Titan World, 6th Block, Koramangala, Bengaluru, Karnataka 560034',
    phone: '9994840000',
    map: 'https://maps.app.goo.gl/uHH5w6Tuhqf99D3X6',
  },
  {
    city: 'Chennai',
    address:
      'BMS Complex, Plot No 9, near Harleys Rd, opposite Buhari Hotel, Kilpauk, Chennai, Tamil Nadu – 600010.',
    phone: '+91 8122222733',
    map: 'https://maps.app.goo.gl/AVyLZ8RTexySkMtt5',
  },
  {
    city: 'Coimbatore',
    address:
      'Third Floor, LTL Building, Avinashi Rd, near LTL Building, Peelamedu West, Civil Aerodrome Post, Coimbatore, Tamil Nadu 641004',
    phone: '8122722733',
    map: 'https://maps.app.goo.gl/cwyUAfEfQYeHpVYG6',
  },
  {
    city: 'Tiruppur',
    address:
      'No-541, 543/338-34, 1st floor, Aadhaar Hospital, Opp to KR Bakes, Puspha Theatre Bus stop, Tiruppur – 641602.',
    phone: '9361135459',
    map: 'https://maps.app.goo.gl/z16dhviwzijMbZpB7',
  },
]

const celebrities = [
  { name: 'Andrea', role: 'Actress & Singer', image: andreaNew, videoId: '94cPYkhV3Bo' },
  { name: 'Chaitra Reddy', role: 'Actress', image: chaitraReddy, videoId: 'eCJ3O4nO9jg', openOnYouTube: true },
  { name: 'Priyanka Deshpande', role: 'Anchor', image: priyankaDeshpande, videoId: '1b7N-JX2NeM' },
  { name: 'Lavanya', role: 'Actress', image: lavanya, videoId: 'lshgSQ9l5KM' },
  { name: 'Kanika Snekan', role: 'Influencer', image: kanikaSnekan, videoId: 'bNleO8pfklk' },
  { name: 'Andrea', role: 'Actress & Singer', image: andrea, videoId: '-NOXkDsrtEA' },
  { name: 'VJ Kalyani', role: 'Anchor', image: vjKalyani, videoId: '6wfaCAcLtDM' },
  { name: 'Alya Manasa', role: 'Actress', image: alyaManasa, videoId: '-ZdRTJxXixw' },
  { name: 'Anitha Sampath', role: 'Actress', image: anithaSampath, videoId: 'hWaJJyOzkF8' },
  { name: 'Pooja Venkat', role: 'Singer', image: poojaVenkat, videoId: 'kZjcqXEe_xY', openOnYouTube: true },
]

const experienceStats = [
  { value: '35,000+', label: 'Happy Clients', icon: 'people' },
  { value: '18,000+', label: 'Dental Implants', icon: 'tooth' },
  { value: '18,000+', label: 'Teeth Alignment', icon: 'alignment' },
  { value: '4000+', label: 'Google Ratings', icon: 'google' },
]

const dentalServices = [
  {
    title: 'Invisalign Aligner',
    image: serviceInvisalign,
    alt: 'Invisalign clear aligners',
    description:
      'Advanced Invisalign treatment using the iTero 5D scanner — offering precise, customised solutions for gaps and bite issues. Virtually invisible, comfortable, and easy to maintain oral hygiene throughout treatment.',
  },
  {
    title: 'Dental Braces',
    image: serviceBraces,
    alt: 'Dental braces treatment',
    description:
      'Expert orthodontic team using modern metal and ceramic brace techniques to correct crooked teeth, gaps, and bite issues — delivering faster, more comfortable, and permanent solutions.',
  },
  {
    title: 'Dental Implants',
    image: serviceImplants,
    alt: 'Dental implant treatment',
    description:
      'A permanent, reliable solution for missing teeth. Our advanced implant treatment restores both function and confidence with natural-looking, long-lasting, and affordable results.',
  },
  {
    title: 'Kids Dentistry',
    image: serviceKidsDentistry,
    alt: 'Child receiving gentle dental care',
    description:
      'Our Kids Zone offers gentle, specialised dental care in a child-friendly environment. Focused on prevention, early diagnosis, and comfortable treatments to build healthy smiles from a young age.',
  },
  {
    title: 'Root Canal Treatment',
    image: serviceRootCanal,
    alt: 'Root canal treatment',
    description:
      'Pain-free root canal procedures using advanced digital imaging and rotary tools — saving your teeth from severe pain, infection, or decay with precise, comfortable, and fast techniques.',
  },
  {
    title: 'Dental Crowns',
    image: serviceCrowns,
    alt: 'Dental crown restoration',
    description:
      'Durable, natural-looking dental crowns that restore damaged teeth and improve appearance. Advanced technology and expert care ensure long-lasting, comfortable results that brighten your smile.',
  },
  {
    title: 'Tooth Decay Treatment',
    image: serviceToothDecay,
    alt: 'Tooth decay treatment',
    description:
      'Safe and effective tooth decay and cavity treatment using advanced diagnostics and tooth-coloured fillings. Our experts stop decay early, protect your teeth, and restore your smile for lasting oral health.',
  },
  {
    title: 'Tooth Extraction',
    image: serviceExtraction,
    alt: 'Tooth extraction treatment',
    description:
      'Safe, painless extraction for severely damaged, decayed, or impacted teeth. Our minimally invasive techniques ensure faster healing and minimal discomfort at our dental hospital.',
  },
  {
    title: 'Wisdom Tooth Removal',
    image: serviceWisdomTooth,
    alt: 'Wisdom tooth removal',
    description:
      "Expert wisdom tooth removal by an Oral Maxillofacial Surgeon to relieve pain, swelling, or infection. Precise, safe surgical extractions for quick recovery at one of India's best dental clinics.",
  },
]

const reviewHighlights = [
  { logo: googleReviewsLogo, alt: 'Google Reviews', value: '4200+', label: 'Happy Clients' },
  { logo: justdialLogo, alt: 'Justdial', value: '6000+', label: 'Verified' },
  { logo: reviewsClinicLogo, alt: "Dr. Kishor's Dentistry", value: '4', label: 'Locations' },
]

const specialistDoctors = [
  {
    name: 'Dr. Akila',
    qualifications: 'BDS, MDS',
    image: doctorAkila,
    specialties: ['Implants', 'Orthodontics'],
  },
  {
    name: 'Dr. Suwetha Rajan',
    qualifications: 'BDS',
    image: doctorSuwethaRajan,
    specialties: ['Restorative dentistry', 'Pediatric dentistry', 'Endodontics'],
  },
  {
    name: 'Dr. Deepa Ruth Christy',
    qualifications: 'BDS',
    image: doctorDeepaRuth,
    specialties: ['General', 'Preventive'],
  },
  {
    name: 'Dr. Suvetha S',
    qualifications: 'BDS',
    image: doctorSuvetha,
    specialties: ['General', 'Preventive'],
  },
  {
    name: 'Dr. Gowsalya',
    qualifications: 'BDS',
    image: doctorGowsalya,
    specialties: ['General', 'Preventive'],
  },
  {
    name: 'Dr. Hareeshma Sudheer',
    qualifications: 'BDS',
    image: doctorHareeshma,
    specialties: ['General', 'Preventive'],
  },
  {
    name: 'Dr. Shrenidhi',
    qualifications: 'BDS',
    image: doctorShrenidhi,
    specialties: ['Implants', 'CBCT'],
  },
  {
    name: 'Dr. Madhuparnee Chaudhury',
    qualifications: 'BDS, MDS',
    image: doctorMadhuparnee,
    specialties: ['Conventional Braces', 'Self-ligating system', 'Lingual orthodontics'],
  },
]

const dentalTechnologies = [
  {
    title: '5D - Itero Scanner',
    image: technologyItero,
    description:
      'The Itero 5D Scanner is an advanced, radiation-free handheld digital imaging system that captures precise 3D full-colour models of the teeth, gums and bite within minutes, replacing uncomfortable traditional putty impressions for greater comfort and accuracy.',
  },
  {
    title: 'Waldent Intra-Oral Camera',
    image: technologyIntraoralCamera,
    description:
      'A high-definition dental diagnostic tool that captures detailed images of teeth and oral structures. It improves early diagnosis, enhances patient education, and supports precise treatment planning for modern dental care.',
  },
  {
    title: 'Implant Studio',
    image: technologyImplantStudio,
    description:
      'Our implant studio ensures accurate and thoughtful placement of dental implants using CBCT-based bone evaluation, providing safe, predictable and permanent replacement of missing teeth.',
  },
  {
    title: 'Microscopic Root Canal Treatment',
    image: technologyMicroscope,
    description:
      'Advanced endodontic treatment performed with high-powered microscopes up to 25x magnification, enabling dentists to visualize hidden canals and intricate anatomical structures for greater precision and successful outcomes.',
  },
  {
    title: 'Conscious Sedation for Kids',
    image: technologyConsciousSedation,
    description:
      'Gentle, painless pediatric dental treatment using conscious sedation to help children stay relaxed and comfortable throughout dental procedures, creating a positive dental experience.',
  },
  {
    title: 'RVG - VATECH',
    image: technologyRvg,
    description:
      'High-precision digital dental X-rays providing instant, detailed images with minimal radiation exposure, allowing accurate diagnosis and improved treatment planning.',
  },
  {
    title: 'Laser-Assisted Gum Treatment',
    image: technologyLaserGumTreatment,
    description:
      'Modern laser technology helps treat gum infections, bleeding gums, gum disease and gum contouring with greater precision, minimal discomfort, reduced bleeding and faster healing.',
  },
]

const patientTestimonials = [
  {
    name: 'Elavarasan Elavarasan',
    review:
      "Amazing experience at Dr Kishor's Dentistry. From consultation to treatment, everything was handled smoothly. Highly recommended dental clinic in Bengaluru.",
  },
  {
    name: 'Sathish V b com B&i',
    review:
      "Excellent experience at Dr Kishor's Dentistry. The staff is polite and supportive. Very satisfied with the dental treatment.",
  },
  {
    name: 'Jaya Kumar',
    review:
      "I had my root canal treatment done at Dr. Kishor's Dentistry, Koramangala. Dr. Kishor explained the procedure clearly and made me feel comfortable throughout. Pain-free treatment and excellent care.",
  },
  {
    name: 'Kavi Kavitha',
    review:
      "Braces or Invisalign India's top for past 10 years Dr. Kishor's Dentistry and happy to start my treatment in this center here. We knew it's coming in Bengaluru and Koramangala is very close to my place of home.",
  },
  {
    name: 'YASH',
    review:
      "Price of dental implant is low at Dr. Kishor's Dentistry. Invisalign in Bangalore is excellent. Kids are happy with the treatment and care.",
  },
  {
    name: 'Pooja',
    review:
      "I had an excellent experience at Dr. Kishor's Dentistry — truly one of the best dental clinics in India. The expert implantologists made my treatment smooth and comfortable. Highly recommended for advanced and reliable dental care.",
  },
  {
    name: 'Aishwarya',
    review:
      "At Dr. Kishor's Dentistry, the teeth cleaning price in Bangalore is affordable and truly worth the expert care. I visited from Koramangala and my smile feels fresher, cleaner, and healthier than ever.",
  },
  {
    name: 'Ruban',
    review:
      "I am very happy with the care and friendly approach at Dr. Kishor's Dentistry. My child felt comfortable throughout the visit. Highly recommended for trusted pediatric dental care in Bangalore — truly one of the best pediatric dental clinics in India.",
  },
  {
    name: 'Priya',
    review:
      "We visited Dr. Kishor's Dentistry for my child's Invisalign treatment and felt comfortable from the very first appointment. The doctors explained everything clearly, and now my child smiles more confidently after the treatment.",
  },
  {
    name: 'Priyanka',
    review:
      "Excellent children's dental care and pediatric dental services — friendly staff, gentle treatment, and a comfortable experience that made my child feel at ease throughout the visit.",
  },
  {
    name: 'Rahul K',
    review:
      "Our positive patient experiences and children's dental care reviews reflect the gentle, caring, and child-friendly dental services provided at Dr. Kishor's Dentistry.",
  },
]

const whyChooseCards = [
  {
    title: 'Comfortable Ambiance',
    description:
      'Dr. Kishor’s dentistry will make you feel more at ease during your visit. We ensure stress-free environment, and this is another reason our patients keep coming back to us for all their dental needs.',
  },
  {
    title: 'Crowned by Times of India',
    description:
      'We are Dr. Kishor’s Dentistry® (Since 2005) – India’s No.1 Diamond Invisalign & Implant Center, recognized as India’s Best Dental Clinic by The Times of India (2024).',
  },
  {
    title: 'Technology We Used',
    items: [
      '5D – Itero Scanner',
      'Waldent Intra- Oral Camera',
      'Implant Studio',
      'Microscopic Root Canal Treatment',
    ],
  },
  {
    title: 'Lifetime Achievement Award',
    description:
      'Dr. Kishor’s Dentistry stands as the first and only orthodontist in India to be honored with the Lifetime Achievement Award in a Tier-2 city by Align Technology Inc.',
  },
  {
    title: 'Proven Success Record',
    description:
      'Thousands of Invisalign treatments and dental implants have been performed by Dr. Kishor’s Dentistry, enabling us to provide the best dental care services to our patients to help them smile confidently with a healthy smile.',
  },
  {
    title: 'Trusted Invisalign First for Kids',
    description:
      'At Dr. Kishor’s Dentistry, Invisalign First safely guides jaw growth in children aged 6–10, correcting early teeth and bite issues like cross bite, over bite, under bite and open bite, with comfortable, removable aligners.',
  },
]

const whyChooseImages = [
  {
    src: newspaperArticle,
    alt: 'Feature article about Dr. Kishor’s orthodontics and Invisalign treatment',
  },
  {
    src: awardPresentation,
    alt: 'Dr. Kishor receiving a dental excellence award',
  },
]

const animatedDoctorName = Array.from("Dr. Kishor's Dentistry")

function PhoneIcon({ className = '' }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.56 3.57.56.55 0 1 .45 1 1V20c0 .55-.45 1-1 1C10.61 21 3 13.39 3 4c0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.24.19 2.45.56 3.57a1 1 0 0 1-.25 1.02l-2.19 2.2Z" />
    </svg>
  )
}

function ExperienceIcon({ type }) {
  if (type === 'people') {
    return (
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <circle cx="32" cy="16" r="10" />
        <circle cx="12" cy="23" r="7" />
        <circle cx="52" cy="23" r="7" />
        <path d="M16 48c0-10 7-17 16-17s16 7 16 17v5H16v-5ZM2 46c0-7 4-12 10-12 3 0 6 1 8 4-4 4-6 9-6 15H2v-7Zm60 0v7H50c0-6-2-11-6-15 2-3 5-4 8-4 6 0 10 5 10 12Z" />
      </svg>
    )
  }

  if (type === 'tooth') {
    return (
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <path d="M17 7c-8 3-10 12-7 21l9 23c2 5 6 5 8 0l5-13 5 13c2 5 6 5 8 0l9-23c3-9 1-18-7-21-6-2-10 2-15 2S23 5 17 7Z" />
        <path d="M21 57h22M23 62h18" fill="none" stroke="currentColor" strokeWidth="3" />
      </svg>
    )
  }

  if (type === 'alignment') {
    return (
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <path d="M10 15h44v8H10zM10 41h44v8H10z" />
        <rect x="14" y="12" width="8" height="14" rx="3" />
        <rect x="28" y="12" width="8" height="14" rx="3" />
        <rect x="42" y="12" width="8" height="14" rx="3" />
        <rect x="14" y="38" width="8" height="14" rx="3" />
        <rect x="28" y="38" width="8" height="14" rx="3" />
        <rect x="42" y="38" width="8" height="14" rx="3" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className="google-icon">
      <text x="4" y="52">G</text>
    </svg>
  )
}

function LocationIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M19 10.1c0 5-7 11-7 11s-7-6-7-11a7 7 0 1 1 14 0Z"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <circle cx="12" cy="10" r="2.4" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  )
}

function App() {
  const [playingVideo, setPlayingVideo] = useState(null)
  const [doctorNameAnimationCycle, setDoctorNameAnimationCycle] = useState(0)
  const {
    index: whyChooseImageIndex,
    isSliding: isWhyChooseImageSliding,
    move: moveWhyChooseImage,
    handleTransitionEnd: handleWhyChooseImageTransitionEnd,
  } = useCircularSlider(whyChooseImages.length)
  const [testimonialIndex, setTestimonialIndex] = useState(0)
  const [isTestimonialCarouselPaused, setIsTestimonialCarouselPaused] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined
    }

    const revealElements = document.querySelectorAll(
      '#home > section:not(.hero), #home > footer',
    )
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return

          entry.target.classList.add('home-scroll-revealed')
          observer.unobserve(entry.target)
        })
      },
      { threshold: 0.12 },
    )

    revealElements.forEach((element) => {
      element.classList.add('home-scroll-reveal')
      observer.observe(element)
    })

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined
    }

    const characterStagger = 160
    const characterAnimationDuration = 5400
    const completedSequencePause = 1200
    const cycleDuration =
      (animatedDoctorName.length - 1) * characterStagger
      + characterAnimationDuration
      + completedSequencePause
    const timer = window.setInterval(() => {
      setDoctorNameAnimationCycle((cycle) => cycle + 1)
    }, cycleDuration)

    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    if (isTestimonialCarouselPaused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined
    }

    const timer = window.setInterval(() => {
      setTestimonialIndex((current) => (current + 1) % patientTestimonials.length)
    }, 5000)

    return () => window.clearInterval(timer)
  }, [isTestimonialCarouselPaused])

  return (
    <main id="home">
      <SiteHeader />

      <section className="hero" aria-label="Invisalign treatment at Dr. Kishor's Dentistry">
        <img
          className="hero-banner"
          src={invisalignBanner}
          alt="India's No. 1 Quadruple Diamond Invisalign Centre. Get up to 25% off Invisalign treatments. 21+ years of excellence, world class recognition, advanced technology, top 1% diamond Invisalign provider."
        />
      </section>

      <section className="celebrity-section" aria-labelledby="celebrity-heading">
        <h1 id="celebrity-heading">The Choice behind celebrity Confidence</h1>
        <p className="celebrity-intro">
          Dr. Kishor’s Dentistry – Trusted by celebrity for camera ready smile with best dental treatments and world class dental care services.
          <br />
          India’s Leading Invisalign center and hospital.
        </p>
        <div className="celebrity-grid">
          {celebrities.map(({ name, role, image, videoId, openOnYouTube }, index) => (
            <article className="celebrity-card" key={`${name}-${index}`}>
              {playingVideo === videoId && !openOnYouTube ? (
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=0&mute=0&controls=1&playsinline=1&rel=0`}
                  title={`${name} YouTube Short`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              ) : (
                <>
                  <img src={image} alt={`${name}, ${role}`} loading="lazy" />
                  {openOnYouTube ? (
                    <a
                      className="play-indicator"
                      href={`https://www.youtube.com/shorts/${videoId}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Watch ${name}'s YouTube Short`}
                    >
                      <span />
                    </a>
                  ) : (
                    <button
                      className="play-indicator"
                      type="button"
                      aria-label={`Play ${name}'s YouTube Short`}
                      onClick={() => setPlayingVideo(videoId)}
                    >
                      <span />
                    </button>
                  )}
                </>
              )}
            </article>
          ))}
        </div>
      </section>

      <section className="awards-image-section" aria-label="Dr. Kishor's Dentistry awards">
        <img
          src={awardsWall}
          alt="Dr. Kishor's Dentistry Invisalign provider awards from 2016 to 2025"
          loading="lazy"
        />
      </section>

      <section className="experience-section" aria-labelledby="experience-heading">
        <h2 id="experience-heading">Overall Doctor&apos;s Experience</h2>
        <div className="experience-panel">
          {experienceStats.map(({ value, label, icon }) => (
            <article className="experience-stat" key={label}>
              <div className="experience-icon">
                <ExperienceIcon type={icon} />
              </div>
              <p className="experience-value">{value}</p>
              <h3>{label}</h3>
            </article>
          ))}
        </div>
      </section>
      <div className="experience-next-strip" aria-hidden="true" />

      <section className="welcome-section" aria-labelledby="welcome-heading">
        <div className="welcome-content">
          <h2 id="welcome-heading">
            Welcome to Dr. Kishor’s Dentistry | India’s 🇮🇳 No.1 Quadruple Diamond Invisalign
            Provider (2022-2025)*
          </h2>
          <div className="welcome-divider" />
          <p className="welcome-description">
            Dr. Kishor’s Dentistry proudly stands as India&apos;s first and only dental clinic powered by humanoid robotic technology.
            We offer complete dental care under one roof, including dental implants and customized orthodontic braces,
            ensuring every patient receives precision-driven treatment for a functional and beautiful smile.
          </p>

          <div className="provider-awards" aria-label="Invisalign provider awards by year">
            {[
              ['2020', 'Gold'],
              ['2021', 'Platinum'],
              ['2022', 'Diamond'],
              ['2023', 'Diamond'],
              ['2024', 'Diamond'],
              ['2025', 'Diamond'],
            ].map(([year, award]) => (
              <div className="provider-award" key={year}>
                <strong>{year}</strong> <span>{award}</span> Invisalign Provider
              </div>
            ))}
          </div>

          <p className="award-note">
            <strong>Lifetime Achievement Award</strong> – Align Technology Inc. (USA) for the highest number of Invisalign cases in India as a Diamond invisalign provider
          </p>
          <p className="award-note">
            *Honored with the <strong>Best Dental Clinic Award</strong> by the Ministry of Health and Family Welfare, as recognized by The Times of India.
          </p>
          <p className="welcome-footnote">
            Invisalign / Braces are not merely used to correct Malocclusion; Orthodontic Treatment also prevents and corrects multiple systemic and functional health problems.
          </p>
        </div>
      </section>

      <section className="lifetime-award-section" aria-labelledby="lifetime-award-heading">
        <div className="lifetime-award-content">
          <img
            className="lifetime-award-image"
            src={lifetimeAward}
            alt="Invisalign Lifetime Achievement Award presented to Dr. Kishor Kumar"
            loading="lazy"
          />
          <div className="lifetime-award-copy">
            <h2 id="lifetime-award-heading">Lifetime Achievement Award</h2>
            <p>
              Dr. Kishor Kumar, Founder of Dr. Kishor’s Dentistry, stands as the first and only orthodontist in India to be honored with the Lifetime Achievement Award in a Tier-2 city by Align Technology Inc., in recognition of his extraordinary accomplishment in delivering the highest number of Invisalign treatments.
            </p>
            <p>
              He has been distinguished as India’s No. 1 Diamond Invisalign Provider for 2022, 2023, 2024, and 2025, a remarkable distinction earned entirely through in-house excellence, without sourcing a single case from external clinics or centers for the past seven consecutive years. Dr. Kishor Kumar continues to set the benchmark and lead the Invisalign landscape in India with unmatched precision, volume, and clinical mastery.
            </p>
          </div>
        </div>
      </section>

      <section className="why-choose-section" aria-labelledby="why-choose-heading">
        <h2 id="why-choose-heading">
          Why Choose{' '}
          <span
            className="animated-doctor-name"
            aria-label="Dr. Kishor's Dentistry"
            key={doctorNameAnimationCycle}
          >
            {animatedDoctorName.map((character, index) => (
              <span
                className="animated-doctor-character"
                aria-hidden="true"
                key={`${character}-${index}`}
                style={{
                  '--character-delay': `${index * 0.16}s`,
                  '--character-duration': '5.4s',
                }}
              >
                {character === ' ' ? '\u00a0' : character}
              </span>
            ))}
          </span>
        </h2>
        <p className="why-choose-subtitle">
          Ranked the No. 1 and Best Dental Clinic by the Ministry of Health
        </p>
        <div className="why-choose-content">
          <div className="why-choose-carousel" aria-label="Dentistry features">
            <div
              className={`why-choose-photo-track${isWhyChooseImageSliding ? ' is-sliding' : ''}`}
              onTransitionEnd={handleWhyChooseImageTransitionEnd}
              style={{ '--photo-index': whyChooseImageIndex }}
            >
              {whyChooseImages.map(({ src, alt }, index) => (
                <div className="why-choose-photo-slide" key={`${src}-${index}`} aria-hidden={index !== whyChooseImageIndex}>
                  <img src={src} alt={alt} />
                </div>
              ))}
            </div>
            <button
              className="carousel-arrow carousel-arrow-previous"
              type="button"
              aria-label="Previous feature image"
              disabled={isWhyChooseImageSliding}
              onClick={() => moveWhyChooseImage(-1)}
            >
              ‹
            </button>
            <button
              className="carousel-arrow carousel-arrow-next"
              type="button"
              aria-label="Next feature image"
              disabled={isWhyChooseImageSliding}
              onClick={() => moveWhyChooseImage(1)}
            >
              ›
            </button>
          </div>
          <div className="why-choose-grid">
            {whyChooseCards.map(({ title, description, items }) => (
              <article className="why-choose-card" key={title}>
                <h3>{title}</h3>
                {items ? (
                  <ul>
                    {items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                ) : (
                  <p>{description}</p>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="consultation-section" aria-labelledby="consultation-heading">
        <div className="consultation-panel">
          <div className="consultation-copy">
            <div className="invisalign-badge">
              <span className="badge-tooth" aria-hidden="true">✦</span>
              <span>India’s No 1 Quadruple<br />DIAMOND Invisalign Centre</span>
            </div>
            <h2 id="consultation-heading">
              Book Your
              <span>Dental</span>
              <span>Consultation</span>
              <span className="consultation-today"><span>n</span> Today</span>
            </h2>
            <div className="consultation-rule" />
            <p>
              Connect with our expert dental team for personalized treatment plans, advanced smile correction, and world-class dental care tailored to your needs.
            </p>
          </div>

          <form
            className="appointment-form"
            action="https://kishorsdentistry.com/contact/"
            method="get"
          >
            <h3>Book Appointment</h3>
            <div className="appointment-fields">
              <input aria-label="Name" name="name" placeholder="Name" required />
              <input
                aria-label="Email Address"
                name="email"
                type="email"
                placeholder="Email Address"
                required
              />
              <input
                aria-label="Phone Number"
                name="phone"
                type="tel"
                placeholder="Phone Number"
                required
              />
              <select aria-label="City" name="city" defaultValue="" required>
                <option value="" disabled>City</option>
                <option value="Bangalore">Bangalore</option>
                <option value="Chennai">Chennai</option>
                <option value="Coimbatore">Coimbatore</option>
                <option value="Tiruppur">Tiruppur</option>
              </select>
            </div>
            <button type="submit">Book Now</button>
          </form>
        </div>
      </section>

      <section className="advanced-care-section" aria-labelledby="advanced-care-heading">
        <div className="advanced-care-content">
          <div className="advanced-care-brand">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M7.2 3.2c1.8-.9 3.3.2 4.8.2s3-1.1 4.8-.2c2.4 1.2 3.2 4.1 2.2 7.1-.7 2.1-1.7 4.6-2.5 6.7-.5 1.4-1.1 3.1-2.2 3.1-1.4 0-1.2-5.8-2.3-5.8s-.9 5.8-2.3 5.8c-1.1 0-1.7-1.7-2.2-3.1-.8-2.1-1.8-4.6-2.5-6.7-1-3-.2-5.9 2.2-7.1Z" />
            </svg>
            <span>DR. KISHOR’S DENTISTRY</span>
          </div>
          <h2 id="advanced-care-heading">
            Advanced Dental Care
            <span>Crafted for You</span>
          </h2>
          <p>
            World-class dental treatments in India — from invisible aligners to full smile
            restorations, all under one trusted roof.
          </p>
          <ul className="advanced-care-features" aria-label="Our dental care features">
            <li><span className="advanced-care-dot" aria-hidden="true" />iTero 5D Scanner</li>
            <li><span className="advanced-care-dot" aria-hidden="true" />Pain-Free Procedures</li>
            <li><span className="advanced-care-dot" aria-hidden="true" />Expert Oral Surgeons</li>
            <li><span className="advanced-care-dot" aria-hidden="true" />Child-Friendly Zones</li>
          </ul>
        </div>
      </section>

      <section className="services-section" aria-labelledby="services-heading">
        <div className="services-content">
          <div className="services-intro">
            <div className="services-intro-line" aria-hidden="true" />
            <h2 id="services-heading">
              Dr. Kishor’s Dentistry – Modern Multispeciality Dental Clinics in Bangalore,
              Chennai, Coimbatore &amp; Tiruppur
            </h2>
            <p>
              Dr. Kishor’s Dentistry provides modern, multispeciality dental care across
              Bangalore, Chennai, Coimbatore and Tiruppur. With 21+ years of clinical
              experience, 60+ experienced doctors and 35,000+ happy patients, our spacious
              multi-chair dental clinics use advanced dental technology to provide braces,
              Invisalign, dental implants, root canal treatment, pediatric dentistry,
              crowns, dentures and laser dentistry under one roof. Our clinics are open all
              days, including Sundays, offering convenient access to dental care across our
              locations.
            </p>
          </div>

          <div className="services-grid">
            {dentalServices.map(({ title, image, alt, description }, index) => (
              <article className="service-card" key={title} aria-label={title}>
                <div className="service-card-inner">
                  <div className="service-card-front">
                    <div className="service-card-image">
                      <img src={image} alt={alt} loading="lazy" />
                      <span className="service-card-number">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="service-card-check" aria-hidden="true">✓</span>
                    </div>
                    <div className="service-card-caption">
                      <h3>{title}</h3>
                      <span>LEARN MORE</span>
                    </div>
                  </div>
                  <div className="service-card-back">
                    <span className="service-card-back-number">
                      SERVICE {String(index + 1).padStart(2, '0')}
                    </span>
                    <h3>{title}</h3>
                    <p>{description}</p>
                    <a href="https://kishorsdentistry.com/contact/">Learn more <span aria-hidden="true">↗</span></a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="services-cta">
            <div>
              <h2>Ready for Your Healthiest Smile?</h2>
              <p>
                Book a consultation with our expert team and discover the right treatment
                for you.
              </p>
            </div>
            <a href="https://kishorsdentistry.com/contact/">
              <span aria-hidden="true">▣</span>
              Book Appointment
            </a>
          </div>
        </div>
      </section>

      <section className="patient-reviews-section" aria-labelledby="patient-reviews-heading">
        <div className="patient-reviews-content">
          <h2 id="patient-reviews-heading">What Our Patients Say Matters Most</h2>
          <div className="patient-reviews-divider" aria-hidden="true" />
          <div className="review-highlights">
            {reviewHighlights.map(({ logo, alt, value, label }) => (
              <article className="review-highlight-card" key={alt}>
                <img className="review-highlight-logo" src={logo} alt={alt} loading="lazy" />
                <p className="review-highlight-value">{value}</p>
                <h3>{label}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="specialist-doctors-section" aria-labelledby="specialist-doctors-heading">
        <div className="specialist-doctors-content">
          <header className="specialist-doctors-header">
            <p className="specialist-doctors-eyebrow">
              <span aria-hidden="true" />
              MEET OUR EXPERTS
              <span aria-hidden="true" />
            </p>
            <h2 id="specialist-doctors-heading">
              Our <span className="outlined-word">Specialist</span>
              <br />
              Doctors
            </h2>
            <p className="specialist-doctors-intro">
              A team of highly qualified dental specialists dedicated to delivering
              world-class care with precision and compassion.
            </p>
          </header>

          <div className="specialist-doctors-grid">
            {specialistDoctors.map(({ name, qualifications, image, specialties }) => (
              <article className="specialist-doctor-card" key={name}>
                <div className="specialist-doctor-photo">
                  <img src={image} alt={name} loading="lazy" />
                  <div className="specialist-doctor-photo-overlay" aria-hidden="true" />
                  <div className="specialist-doctor-photo-shimmer" aria-hidden="true" />
                  <span className="specialist-doctor-view" aria-hidden="true">↗</span>
                </div>
                <div className="specialist-doctor-info">
                  <h3>{name}, {qualifications}</h3>
                  <p>Dental Surgeon</p>
                  <ul aria-label={`${name} specialties`}>
                    {specialties.map((specialty) => (
                      <li key={specialty}>{specialty}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="technology-section" aria-labelledby="technology-heading">
        <div className="technology-content">
          <header className="technology-header">
            <span className="technology-eyebrow">ADVANCED DENTAL TECHNOLOGY</span>
            <h2 id="technology-heading">Technology We Use</h2>
            <p>
              Delivering precise, comfortable and modern dental care through world-class
              digital technologies and advanced treatment systems.
            </p>
          </header>
          <div className="technology-grid">
            {dentalTechnologies.map(({ title, image, description }) => (
              <article className="technology-card" key={title} tabIndex={0}>
                <div className="technology-card-image">
                  <img src={image} alt={title} loading="lazy" />
                </div>
                <div className="technology-card-content">
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="testimonial-section" aria-labelledby="testimonials-heading">
        <div className="testimonial-container">
          <header className="testimonial-heading">
            <span className="testimonial-eyebrow">
              <span aria-hidden="true">★</span>
              GOOGLE REVIEWS
            </span>
            <h2 id="testimonials-heading">Smiles That Speak for Themselves</h2>
            <p>
              Thousands of happy patients trust Dr. Kishor&apos;s Dentistry for advanced,
              comfortable and personalized dental care.
            </p>
          </header>

          <div
            className="testimonial-carousel"
            onMouseEnter={() => setIsTestimonialCarouselPaused(true)}
            onMouseLeave={() => setIsTestimonialCarouselPaused(false)}
            onFocus={() => setIsTestimonialCarouselPaused(true)}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) {
                setIsTestimonialCarouselPaused(false)
              }
            }}
          >
            <button
              className="testimonial-arrow testimonial-arrow-previous"
              type="button"
              aria-label="Previous reviews"
              onClick={() =>
                setTestimonialIndex((current) =>
                  (current - 1 + patientTestimonials.length) % patientTestimonials.length,
                )
              }
            >
              ‹
            </button>
            <div className="testimonial-viewport">
              <div
                className="testimonial-track"
                style={{ '--testimonial-index': testimonialIndex }}
              >
                {[...patientTestimonials, ...patientTestimonials.slice(0, 3)].map(
                  ({ name, review }, index) => (
                  <article
                    className="testimonial-card"
                    key={`${name}-${index}`}
                    aria-hidden={index >= patientTestimonials.length}
                  >
                    <div className="testimonial-card-header">
                      <div className="testimonial-google">
                        <span className="testimonial-google-mark" aria-hidden="true">G</span>
                        <h3>Google Reviews</h3>
                      </div>
                      <div className="testimonial-stars" aria-label="5 out of 5 stars">★★★★★</div>
                    </div>
                    <span className="testimonial-quote" aria-hidden="true">“</span>
                    <p className="testimonial-review">{review}</p>
                    <footer className="testimonial-reviewer">
                      <span className="testimonial-avatar" aria-hidden="true">
                        {name.charAt(0).toUpperCase()}
                      </span>
                      <span className="testimonial-reviewer-name">{name}</span>
                    </footer>
                  </article>
                  ),
                )}
              </div>
            </div>
            <button
              className="testimonial-arrow testimonial-arrow-next"
              type="button"
              aria-label="Next reviews"
              onClick={() =>
                setTestimonialIndex((current) => (current + 1) % patientTestimonials.length)
              }
            >
              ›
            </button>
          </div>
        </div>
      </section>

      <section className="clinic-locations-section" aria-labelledby="clinic-locations-heading">
        <div className="clinic-locations-content">
          <div className="clinic-locations-copy">
            <h2 id="clinic-locations-heading">
              Find Dr. Kishor&apos;s Dentistry Near You
            </h2>
            <div className="clinic-locations-divider" aria-hidden="true" />
            <p>
              Discover Dr. Kishor’s dentistry’s other locations offering advanced pediatric
              dental care, braces treatment, Invisalign, and child-friendly dental services
              at the Best Pediatric Dental and Orthodontic Center in India.
            </p>
            <div className="clinic-locations-details">
              <a href="mailto:drkishorsdentistry@gmail.com">
                <span className="clinic-details-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none">
                    <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.7" />
                    <path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="1.7" />
                  </svg>
                </span>
                <span>Mail: drkishorsdentistry@gmail.com</span>
              </a>
              <div>
                <span className="clinic-details-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.7" />
                    <path d="M12 7v5l3 2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                  </svg>
                </span>
                <span>Opening Hours: 09:30 AM – 8:00 PM (Including Sunday)</span>
              </div>
            </div>
          </div>

          <div className="clinic-locations-map">
            <iframe
              title="Dr. Kishor's Dentistry clinic locations"
              src="https://www.google.com/maps/d/embed?mid=1STMvnaO1QaTL7niyG4znox98B7PkbKA&ehbc=2E312F"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <div className="clinic-location-labels" aria-label="Clinic cities">
              {[
                ['Bengaluru', '9994840000'],
                ['Chennai', '8122222733'],
                ['Coimbatore', '8122722733'],
                ['Tiruppur', '9361135459'],
              ].map(([city, phone]) => (
                <a href={`tel:${phone}`} key={city}>
                  <LocationIcon />
                  {city}
                </a>
              ))}
            </div>
          </div>
        </div>

        <aside className="clinic-disclaimer">
          <h3>Disclaimer</h3>
          <p>
            Disclaimer: All content, including text, images, videos, promotional materials,
            and price details published on the Dr. Kishor’s Dentistry website and social
            media platforms, is provided for marketing, informational, and educational
            purposes only and does not constitute medical or dental advice. Patients are
            advised to consult directly with our qualified dental professionals for a
            personalized diagnosis, treatment plan, and clinical recommendations based on
            their individual oral health condition.
          </p>
        </aside>
      </section>

      <footer className="site-footer">
        <div className="footer-main">
          <div className="footer-brand-row">
            <a href="#home" aria-label="Dr. Kishor's Dentistry home">
              <img src={footerDentistryLogo} alt="Dr. Kishor's Dentistry" loading="lazy" />
            </a>
            <span className="footer-brand-divider" aria-hidden="true" />
            <a
              href="https://kishorsdentistry.com/kids-zone/"
              aria-label="Kishor's Kids Zone"
            >
              <img src={footerKidsZoneLogo} alt="Kishor's Kids Zone" loading="lazy" />
            </a>
          </div>

          <div className="footer-clinics">
            {footerClinics.map(({ city, address, phone, map }) => (
              <article className="footer-clinic" key={city}>
                <h2>DR. KISHOR&apos;S DENTISTRY - {city.toUpperCase()}</h2>
                <p>{address}</p>
                <a href={`tel:${phone.replace(/\s/g, '')}`}>Call: {phone}</a>
                <a href={map} target="_blank" rel="noreferrer">Map Location</a>
              </article>
            ))}
          </div>

          <div className="footer-details">
            <section className="footer-links" aria-labelledby="footer-links-heading">
              <h2 id="footer-links-heading">QUICK LINKS</h2>
              <ul>
                {[
                  ['Home', '#home'],
                  ['About Us', '#about'],
                  ['Services', '#services'],
                  ['Blogs', 'https://kishorsdentistry.com/blogs/'],
                  ['Testimonials', '#testimonials'],
                  ['Gallery', 'https://kishorsdentistry.com/gallery/'],
                  ['Contact Us', '/contact/'],
                ].map(([label, href]) => (
                  <li key={label}><a href={href}>{label}</a></li>
                ))}
              </ul>
            </section>

            <section className="footer-hours" aria-labelledby="footer-hours-heading">
              <h2 id="footer-hours-heading">OPENING HOURS</h2>
              <h3>Opening Hours</h3>
              <p>We’re open all days</p>
              <p>9:30 AM – 8:00 PM</p>
              <span>(Including Sunday)</span>
            </section>

            <section className="footer-contact" aria-labelledby="footer-contact-heading">
              <h2 id="footer-contact-heading">CONTACT US</h2>
              <a className="footer-contact-phone" href="tel:+918122722733">
                +91 8122722733
              </a>
              <div className="footer-social-links" aria-label="Social media">
                <a href="https://www.facebook.com/drkishorsdentistry" aria-label="Facebook">
                  f
                </a>
                <a href="https://instagram.com/drkishorsdentistry" aria-label="Instagram">
                  ◎
                </a>
                <a href="https://www.youtube.com/@Dr.KishorsDentistry" aria-label="YouTube">
                  ▶
                </a>
              </div>
            </section>
          </div>
        </div>

        <div className="footer-bottom">
          <p>Copyright © {new Date().getFullYear()} Dr. Kishor’s Dentistry</p>
          <a href="tel:9994840000" aria-label="Call Dr. Kishor's Dentistry">
            <PhoneIcon />
          </a>
        </div>
      </footer>

      <a className="floating-call" href="tel:9994840000" aria-label="Call Dr. Kishor's Dentistry">
        <PhoneIcon />
      </a>
    </main>
  )
}

export default App
