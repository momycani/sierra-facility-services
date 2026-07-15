import { Link } from "react-router";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link className="site-logo footer-logo" to="/">
            <span className="logo-mark">SFS</span>

            <span className="logo-text">
              <strong>Sierra</strong>
              <span>Facility Services</span>
            </span>
          </Link>

          <p>
            Reliable commercial facility maintenance, repairs, inspections, and
            project support throughout Northern Nevada.
          </p>
        </div>

        <div>
          <h2>Company</h2>

          <div className="footer-links">
            <Link to="/about">About</Link>
            <Link to="/projects">Projects</Link>
            <Link to="/safety">Safety</Link>
            <Link to="/contact">Request a Quote</Link>
          </div>
        </div>

        <div>
          <h2>Services</h2>

          <div className="footer-links">
            <Link to="/services">Preventive Maintenance</Link>
            <Link to="/services">Commercial Repairs</Link>
            <Link to="/services">Property Inspections</Link>
            <Link to="/services">Project Closeout Support</Link>
          </div>
        </div>

        <div>
          <h2>Contact</h2>

          <address className="footer-contact">
            <span>Reno, Nevada</span>
            <a href="tel:7755550147">(775) 555-0147</a>
            <a href="mailto:service@sierrafacilityservices.com">
              service@sierrafacilityservices.com
            </a>
          </address>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-content">
          <p>
            © {currentYear} Sierra Facility Services. All rights reserved.
          </p>

          <p>Reliable Building Solutions. Exceptional Service.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;