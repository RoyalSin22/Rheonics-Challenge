
import logo from '../assets/Rheonics_Logo.jpg'

export default function Header() {
  return (
    <header className="site-header">
      <div className="container header-content">
        <a href="https://rheonics.com/" aria-label="Rheonics website">
          <img
            className="brand-logo"
            src={logo}
            alt="Rheonics logo"
          />
        </a>

        <span className="header-title">
          Request for Quotation
        </span>

        <a
          className="header-link"
          href="https://rheonics.com/products/srv/"
        >
          SRV Product
        </a>
      </div>
    </header>
  )
}
