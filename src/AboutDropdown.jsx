import './ServicesDropdown.css'

function AboutDropdown({ className, href = 'https://kishorsdentistry.com/about-us-dr-kishors-dentistry' }) {
  return (
    <div className="site-service-item site-about-item">
      <a
        className={`site-service-trigger ${className ?? ''}`}
        href={href}
        aria-haspopup="menu"
      >
        About us <span className="site-service-chevron" aria-hidden="true" />
      </a>
      <ul className="site-service-menu" role="menu" aria-label="About us">
        <li role="none">
          <a className="site-service-link" role="menuitem" href="https://kishorsdentistry.com/blogs/">Blogs</a>
        </li>
        <li className="site-service-subitem" role="none">
          <a
            className="site-service-link site-service-submenu-trigger"
            role="menuitem"
            href="https://kishorsdentistry.com/gallery/"
            aria-haspopup="menu"
          >
            Gallery
          </a>
          <ul className="site-service-menu site-service-submenu" role="menu" aria-label="Gallery">
            <li role="none">
              <a className="site-service-link" role="menuitem" href="https://kishorsdentistry.com/gallery/smile-gallery/">Smile Gallery</a>
            </li>
            <li role="none">
              <a className="site-service-link" role="menuitem" href="https://kishorsdentistry.com/gallery/video-gallery/">Video Gallery</a>
            </li>
          </ul>
        </li>
      </ul>
    </div>
  )
}

export default AboutDropdown
