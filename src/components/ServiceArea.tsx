import { Link } from "react-router";

const serviceLocations = [
  "Reno",
  "Sparks",
  "Carson City",
  "Fernley",
  "Dayton",
  "Minden & Gardnerville",
];

function ServiceArea() {
  return (
    <>
      <section className="service-area">
        <div className="container service-area-grid">
          <div className="service-area-content">
            <p className="section-eyebrow">Service Area</p>

            <h2>Local facility support across Northern Nevada</h2>

            <p>
              Sierra Facility Services supports commercial properties, retail
              locations, offices, and managed communities throughout the region.
            </p>

            <div className="location-list" aria-label="Cities served">
              {serviceLocations.map((location) => (
                <span key={location}>{location}</span>
              ))}
            </div>

            <p className="service-area-note">
              Have a property outside our primary service area? Contact us to
              discuss scheduling and availability.
            </p>
          </div>

          <aside className="response-card">
            <span className="response-card-icon" aria-hidden="true">
              24
            </span>

            <p className="response-card-label">Responsive Coordination</p>

            <h3>Facility issues do not wait for a convenient time.</h3>

            <p>
              Our team responds quickly, communicates clearly, and coordinates
              the right next steps for your property.
            </p>

            <a className="response-phone" href="tel:7755550147">
              (775) 555-0147
            </a>
          </aside>
        </div>
      </section>

      <section className="home-cta">
        <div className="container home-cta-content">
          <div>
            <p className="home-cta-label">Ready to get started?</p>

            <h2>Let’s take care of your facility.</h2>

            <p>
              Tell us about your property, service needs, or upcoming project
              and our team will help determine the next step.
            </p>
          </div>

          <div className="home-cta-actions">
            <Link className="button button-primary" to="/contact">
              Request a Quote
            </Link>

            <a
              className="button button-outline-light"
              href="tel:7755550147"
            >
              Call Our Team
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

export default ServiceArea;