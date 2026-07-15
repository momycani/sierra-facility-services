import { useState } from "react";
import { Link, NavLink } from "react-router";

const navigation = [
  { label: "Home", path: "/" },
  { label: "Services", path: "/services" },
  { label: "Projects", path: "/projects" },
  { label: "About", path: "/about" },
  { label: "Safety", path: "/safety" },
];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <div className="header-top">
        <div className="container header-top-content">
          <p>Serving Reno, Sparks, Carson City, and Northern Nevada</p>

          <a href="tel:7755550147">(775) 555-0147</a>
        </div>
      </div>

      <div className="container header-main">
        <Link
          className="site-logo"
          to="/"
          onClick={closeMenu}
          aria-label="Sierra Facility Services home"
        >
          <span className="logo-mark">SFS</span>

          <span className="logo-text">
            <strong>Sierra</strong>
            <span>Facility Services</span>
          </span>
        </Link>

        <button
          className="menu-toggle"
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((current) => !current)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav
          id="primary-navigation"
          className={`primary-navigation ${menuOpen ? "is-open" : ""}`}
          aria-label="Primary navigation"
        >
          {navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={closeMenu}
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              {item.label}
            </NavLink>
          ))}

          <Link
            className="button button-primary header-cta"
            to="/contact"
            onClick={closeMenu}
          >
            Request a Quote
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;