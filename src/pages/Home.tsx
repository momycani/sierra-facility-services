import { Link } from "react-router";
import { featuredServices } from "../data/services";
import WhySierra from "../components/WhySierra";
import FeaturedProject from "../components/FeaturedProject";
import ServiceArea from "../components/ServiceArea";

const trustItems = [
  {
    title: "Responsive Service",
    description: "Clear communication from request through completion.",
  },
  {
    title: "Preventive Care",
    description: "Proactive support designed to reduce costly disruptions.",
  },
  {
    title: "Qualified Partners",
    description: "Reliable technicians and service vendors for every property.",
  },
  {
    title: "Documented Results",
    description: "Organized updates, photographs, and closeout records.",
  },
];

function Home() {
  return (
    <main className="home-page">
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-content">
            <p className="eyebrow">
              Commercial Facility Care | Northern Nevada
            </p>

            <h1>Your Building. Our Priority.</h1>

            <p className="hero-description">
              Dependable maintenance, repairs, inspections, and project support
              that keep commercial properties safe, functional, and ready for
              business.
            </p>

            <div className="hero-actions">
              <Link className="button button-primary" to="/contact">
                Request a Quote
              </Link>

              <Link className="button button-outline-light" to="/services">
                Explore Our Services
              </Link>
            </div>
          </div>

          <aside className="hero-service-card">
            <span className="hero-card-label">Complete Facility Support</span>

            <h2>One call. One accountable partner.</h2>

            <p>
              From routine maintenance to urgent repairs, Sierra Facility
              Services coordinates the details so your team can stay focused on
              the business.
            </p>

            <Link className="hero-card-link" to="/about">
              Meet Sierra Facility Services
              <span aria-hidden="true">→</span>
            </Link>
          </aside>
        </div>
      </section>

      <section className="trust-strip" aria-label="Service commitments">
        <div className="container trust-grid">
          {trustItems.map((item) => (
            <article className="trust-item" key={item.title}>
              <span className="trust-accent" />

              <div>
                <h2>{item.title}</h2>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="services-preview">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="section-eyebrow">What We Do</p>

              <h2>Complete care for commercial properties</h2>
            </div>

            <div className="section-heading-copy">
              <p>
                Flexible facility support tailored to the needs of property
                managers, business owners, and commercial teams throughout
                Northern Nevada.
              </p>

              <Link className="text-link" to="/services">
                View all services
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          <div className="services-card-grid">
            {featuredServices.map((service, index) => (
              <article className="service-card" key={service.title}>
                <div className="service-card-image">
                  <img src={service.image} alt={service.imageAlt} />

                  <span className="service-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="service-card-content">
                  <h3>{service.title}</h3>

                  <p>{service.description}</p>

                  <ul>
                    {service.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>

                  <Link className="service-card-link" to="/services">
                    Learn more
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <WhySierra />
      <FeaturedProject />
      <ServiceArea />
    </main>
  );
}

export default Home;