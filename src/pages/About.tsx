import { Link } from "react-router";

const companyValues = [
  {
    number: "01",
    title: "Accountability",
    description:
      "We take ownership of requests, communication, follow-up, and completion instead of allowing details to fall between teams.",
  },
  {
    number: "02",
    title: "Responsiveness",
    description:
      "Property concerns receive timely attention, realistic expectations, and clear next steps.",
  },
  {
    number: "03",
    title: "Practical Solutions",
    description:
      "Recommendations are based on the property, operational priorities, available resources, and long-term value.",
  },
  {
    number: "04",
    title: "Visible Communication",
    description:
      "Updates, findings, photographs, schedules, and outstanding items remain organized and accessible.",
  },
];

const operatingPrinciples = [
  "Understand the property before recommending the work",
  "Keep owners, managers, tenants, and vendors informed",
  "Address safety and operational concerns early",
  "Document progress and verify final completion",
];

const companyMilestones = [
  {
    title: "Local Knowledge",
    description:
      "Service designed around Northern Nevada properties, weather, schedules, and operating conditions.",
  },
  {
    title: "Flexible Support",
    description:
      "Individual service requests, recurring maintenance, inspections, improvements, and project coordination.",
  },
  {
    title: "One Accountable Partner",
    description:
      "A consistent point of contact from the first request through final documentation and closeout.",
  },
];

function About() {
  return (
    <main className="about-page">
      <section className="page-hero about-page-hero">
        <div className="container page-hero-content">
          <p className="eyebrow">About Sierra</p>

          <h1>Facility service built around dependable follow-through</h1>

          <p>
            Sierra Facility Services helps commercial property teams coordinate
            maintenance, repairs, inspections, vendors, and projects with
            greater clarity and accountability.
          </p>

          <Link className="button button-primary" to="/contact">
            Work With Sierra
          </Link>
        </div>
      </section>

      <section className="about-story">
        <div className="container about-story-grid">
          <div className="about-story-content">
            <p className="section-eyebrow">Our Story</p>

            <h2>Built for the way commercial properties actually operate</h2>

            <p>
              Facility work rarely involves only one task or one person. A
              repair may require property access, tenant communication,
              specialty vendors, photographs, approvals, inspections, and
              final documentation.
            </p>

            <p>
              Sierra Facility Services was created to bring those moving parts
              together. We combine practical property support with organized
              coordination so clients always know what is happening, what comes
              next, and what remains outstanding.
            </p>

            <p>
              Whether the need is a routine inspection, an urgent repair, or a
              multi-step improvement project, our role is to help keep the
              property safe, functional, presentable, and ready for business.
            </p>

            <Link className="text-link" to="/services">
              Explore our services
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="about-story-image">
            <img
              src="/images/project-planning.jpg"
              alt="Facility professionals reviewing plans and coordinating work"
            />

            <div className="about-image-callout">
              <strong>Clear from start to finish</strong>
              <span>
                Communication, coordination, documentation, and follow-through
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="about-mission">
        <div className="container about-mission-grid">
          <div className="mission-heading">
            <p className="section-eyebrow">Our Mission</p>

            <h2>Make facility service easier to manage</h2>
          </div>

          <div className="mission-statement">
            <p>
              Our mission is to provide responsive, organized facility support
              that protects commercial properties and gives clients confidence
              that every request is being managed responsibly.
            </p>

            <div className="mission-principles">
              {operatingPrinciples.map((principle) => (
                <div className="mission-principle" key={principle}>
                  <span aria-hidden="true">✓</span>
                  <p>{principle}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="company-values">
        <div className="container">
          <div className="company-values-heading">
            <p className="section-eyebrow">Our Values</p>

            <h2>The standards behind every service request</h2>

            <p>
              Strong facility relationships are built through consistency,
              honesty, responsiveness, and the willingness to own the details.
            </p>
          </div>

          <div className="company-values-grid">
            {companyValues.map((value) => (
              <article className="company-value-card" key={value.number}>
                <span>{value.number}</span>

                <h3>{value.title}</h3>

                <p>{value.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-team-section">
        <div className="container about-team-grid">
          <div className="about-team-image">
            <img
              src="/images/about-team.jpg"
              alt="Two construction professionals collaborating at a worksite"
            />
          </div>

          <div className="about-team-content">
            <p className="section-eyebrow">How We Work</p>

            <h2>A practical extension of your property team</h2>

            <p>
              Sierra works alongside owners, property managers, office teams,
              tenants, contractors, and specialty vendors. We adapt to the
              communication and reporting needs of each client while
              maintaining one consistent standard for follow-through.
            </p>

            <div className="company-milestones">
              {companyMilestones.map((milestone) => (
                <article key={milestone.title}>
                  <span aria-hidden="true" />

                  <div>
                    <h3>{milestone.title}</h3>
                    <p>{milestone.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="services-cta">
        <div className="container services-cta-content">
          <div>
            <p className="home-cta-label">A better service experience</p>

            <h2>Put dependable support behind your property.</h2>

            <p>
              Tell us what you manage, what needs attention, and where your team
              could use additional support.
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

export default About;