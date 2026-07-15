import { Link } from "react-router";
import {
  featuredServices,
  supportServices,
} from "../data/services";

const processSteps = [
  {
    number: "01",
    title: "Tell Us What You Need",
    description:
      "Share the property details, service concern, timing, and access requirements.",
  },
  {
    number: "02",
    title: "We Coordinate the Work",
    description:
      "Our team organizes scheduling, vendors, communication, and on-site activity.",
  },
  {
    number: "03",
    title: "You Receive Clear Updates",
    description:
      "We provide progress information, photographs, findings, and next steps.",
  },
  {
    number: "04",
    title: "Completion Is Verified",
    description:
      "Outstanding items are followed through and final records are organized.",
  },
];

function Services() {
  return (
    <main className="services-page">
      <section className="page-hero services-page-hero">
        <div className="container page-hero-content">
          <p className="eyebrow">Commercial Facility Services</p>

          <h1>Practical support for every part of your property</h1>

          <p>
            From preventive maintenance and routine repairs to inspections,
            vendor coordination, and project closeout, Sierra Facility Services
            keeps the work organized and moving forward.
          </p>

          <Link className="button button-primary" to="/contact">
            Discuss Your Facility Needs
          </Link>
        </div>
      </section>

      <section className="services-intro">
        <div className="container services-intro-grid">
          <div>
            <p className="section-eyebrow">Complete Facility Care</p>

            <h2>More than a work order</h2>
          </div>

          <div>
            <p>
              Reliable facility service requires communication, coordination,
              documentation, and follow-through. We work with property managers,
              business owners, tenants, vendors, and project teams to keep every
              detail visible.
            </p>

            <p>
              Services can be scheduled individually, bundled into an ongoing
              maintenance program, or tailored around a specific property or
              project.
            </p>
          </div>
        </div>
      </section>

      <section className="services-detail">
        <div className="container services-detail-list">
          {featuredServices.map((service, index) => (
            <article
              className={`service-detail-row ${
                index % 2 === 1 ? "service-detail-reverse" : ""
              }`}
              key={service.title}
            >
              <div className="service-detail-image">
                <img src={service.image} alt={service.imageAlt} />

                <span>{String(index + 1).padStart(2, "0")}</span>
              </div>

              <div className="service-detail-content">
                <p className="service-detail-label">Core Service</p>

                <h2>{service.title}</h2>

                <p>{service.description}</p>

                <ul>
                  {service.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>

                <Link className="text-link" to="/contact">
                  Request this service
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="support-services">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="section-eyebrow">Additional Support</p>

              <h2>Flexible services for busy property teams</h2>
            </div>

            <div className="section-heading-copy">
              <p>
                Add targeted support where your internal team, vendors, or
                project partners need more coordination and follow-through.
              </p>
            </div>
          </div>

          <div className="support-services-grid">
            {supportServices.map((service, index) => (
              <article className="support-service-card" key={service.title}>
                <span className="support-service-number">
                  {String(index + 4).padStart(2, "0")}
                </span>

                <h3>{service.title}</h3>

                <p>{service.description}</p>

                <ul>
                  {service.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="service-process">
        <div className="container">
          <div className="service-process-heading">
            <p className="section-eyebrow">How It Works</p>

            <h2>A straightforward process from request to completion</h2>
          </div>

          <div className="process-grid">
            {processSteps.map((step) => (
              <article className="process-step" key={step.number}>
                <span>{step.number}</span>

                <h3>{step.title}</h3>

                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="services-cta">
        <div className="container services-cta-content">
          <div>
            <p className="home-cta-label">Need something not listed?</p>

            <h2>Let’s talk about your property.</h2>

            <p>
              Every facility is different. Tell us what you are managing and
              where your team needs support.
            </p>
          </div>

          <Link className="button button-primary" to="/contact">
            Request a Quote
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Services;