import { Link } from "react-router";

function NotFound() {
  return (
    <main className="not-found-page">
      <section className="not-found-section">
        <div className="container not-found-content">
          <div className="not-found-code" aria-hidden="true">
            404
          </div>

          <p className="section-eyebrow">Page Not Found</p>

          <h1>This page needs a little maintenance.</h1>

          <p className="not-found-description">
            The page may have moved, the address may be incorrect, or the link
            may no longer be available. Let’s get you back to a working part of
            the site.
          </p>

          <div className="not-found-actions">
            <Link className="button button-primary" to="/">
              Return Home
            </Link>

            <Link className="button button-outline-light" to="/services">
              View Services
            </Link>
          </div>

          <div className="not-found-links">
            <span>Looking for something specific?</span>

            <Link to="/projects">Projects</Link>
            <Link to="/about">About Sierra</Link>
            <Link to="/contact">Request a Quote</Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default NotFound;