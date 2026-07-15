import { Link } from "react-router";

const safetyPriorities = [
  {
    number: "01",
    title: "Pre-Work Planning",
    description:
      "Site conditions, access requirements, occupied areas, scheduling constraints, and work expectations are reviewed before service begins.",
  },
  {
    number: "02",
    title: "Clear Work Areas",
    description:
      "Work zones, equipment placement, pedestrian routes, and property access are coordinated to reduce unnecessary disruption.",
  },
  {
    number: "03",
    title: "Active Communication",
    description:
      "Property contacts, occupants, technicians, and vendors receive the information needed to work safely and stay aligned.",
  },
  {
    number: "04",
    title: "Documented Follow-Through",
    description:
      "Findings, concerns, photographs, corrective actions, and outstanding items are recorded and communicated.",
  },
];

const safetyProcess = [
  {
    step: "Before",
    title: "Review the Site",
    description:
      "Confirm scope, access, property conditions, occupants, equipment needs, and potential service conflicts.",
  },
  {
    step: "During",
    title: "Maintain Awareness",
    description:
      "Keep work areas controlled, communicate changing conditions, and address concerns as they are identified.",
  },
  {
    step: "After",
    title: "Verify Completion",
    description:
      "Review the completed work, remove equipment and materials, document results, and identify any required follow-up.",
  },
];

const fieldStandards = [
  "Appropriate personal protective equipment for the work and site",
  "Clearly identified work areas and access routes",
  "Coordination around tenants, customers, employees, and visitors",
  "Immediate communication of hazards or changing conditions",
  "Photographic records and completion documentation",
  "Organized escalation of unresolved safety concerns",
];

function Safety() {
  return (
    <main className="safety-page">
      <section className="page-hero safety-page-hero">
        <div className="container page-hero-content">
          <p className="eyebrow">Safety and Site Awareness</p>

          <h1>Every service begins with a safer plan</h1>

          <p>
            Sierra Facility Services incorporates planning, communication,
            hazard awareness, and documented follow-through into every property
            visit and coordinated project.
          </p>

          <Link className="button button-primary" to="/contact">
            Discuss Your Property
          </Link>
        </div>
      </section>

      <section className="safety-intro">
        <div className="container safety-intro-grid">
          <div className="safety-intro-content">
            <p className="section-eyebrow">Our Commitment</p>

            <h2>Protecting people, property, and daily operations</h2>

            <p>
              Commercial facility work often takes place around tenants,
              employees, customers, equipment, vehicles, and active business
              operations. That environment requires more than simply completing
              the assigned task.
            </p>

            <p>
              Sierra coordinates work with an awareness of who uses the
              property, how the site operates, and what conditions must be
              managed before, during, and after service.
            </p>
          </div>

          <aside className="safety-statement">
            <span className="safety-statement-mark" aria-hidden="true">
              S
            </span>

            <p className="safety-statement-label">The Sierra Standard</p>

            <blockquote>
              Work should be completed responsibly, communicated clearly, and
              leave the property safe, orderly, and ready for normal use.
            </blockquote>

            <span className="safety-statement-footer">
              Safety is part of the process, not a final checklist.
            </span>
          </aside>
        </div>
      </section>

      <section className="safety-priorities">
        <div className="container">
          <div className="safety-priorities-heading">
            <p className="section-eyebrow">Safety Priorities</p>

            <h2>Consistent attention at every stage of the work</h2>

            <p>
              The specific requirements may vary by property and service, but
              these operating priorities remain consistent.
            </p>
          </div>

          <div className="safety-priorities-grid">
            {safetyPriorities.map((priority) => (
              <article className="safety-priority-card" key={priority.number}>
                <span>{priority.number}</span>

                <h3>{priority.title}</h3>

                <p>{priority.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="safety-process">
        <div className="container">
          <div className="safety-process-heading">
            <p className="section-eyebrow">Before, During, and After</p>

            <h2>A complete approach to site responsibility</h2>

            <p>
              Safe execution depends on preparation before work starts,
              awareness while it is underway, and verification before the site
              is released.
            </p>
          </div>

          <div className="safety-process-grid">
            {safetyProcess.map((item, index) => (
              <article className="safety-process-step" key={item.step}>
                <div className="safety-process-number">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <p className="safety-process-label">{item.step}</p>

                <h3>{item.title}</h3>

                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="field-safety">
        <div className="container field-safety-grid">
          <div className="field-safety-image">
            <img
              src="/images/safety-team.jpg"
              alt="Construction workers wearing hard hats and safety vests at a worksite"
            />

            <div className="field-safety-image-label">
              <strong>Site-ready coordination</strong>
              <span>Planning and communication for active properties</span>
            </div>
          </div>

          <div className="field-safety-content">
            <p className="section-eyebrow">In the Field</p>

            <h2>Practical standards for active commercial sites</h2>

            <p>
              Each assignment is coordinated around the service being
              performed, the property environment, and any client or site
              requirements communicated to our team.
            </p>

            <div className="field-standards-list">
              {fieldStandards.map((standard) => (
                <div className="field-standard" key={standard}>
                  <span aria-hidden="true">✓</span>
                  <p>{standard}</p>
                </div>
              ))}
            </div>

            <Link className="text-link" to="/services">
              Review our facility services
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="safety-reporting">
        <div className="container safety-reporting-content">
          <div>
            <p className="home-cta-label">See something that needs attention?</p>

            <h2>Clear reporting helps prevent larger problems.</h2>

            <p>
              Property concerns, changing conditions, access issues, and
              unresolved items should remain visible until the appropriate
              action is completed.
            </p>
          </div>

          <Link className="button button-primary" to="/contact">
            Contact Sierra
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Safety;