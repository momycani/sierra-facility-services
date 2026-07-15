const advantages = [
  {
    number: "01",
    title: "One Point of Contact",
    description:
      "A single accountable partner coordinates service requests, scheduling, vendors, updates, and completion.",
  },
  {
    number: "02",
    title: "Clear Communication",
    description:
      "Property teams receive timely updates, documented findings, photographs, and straightforward next steps.",
  },
  {
    number: "03",
    title: "Proactive Support",
    description:
      "We identify concerns early and help prioritize corrective work before small issues become costly disruptions.",
  },
  {
    number: "04",
    title: "Verified Completion",
    description:
      "Work is reviewed, documented, and followed through so outstanding items do not quietly disappear.",
  },
];

const companyStats = [
  {
    value: "150+",
    label: "Properties Supported",
  },
  {
    value: "2,400+",
    label: "Service Requests Completed",
  },
  {
    value: "24 hr",
    label: "Response Coordination",
  },
  {
    value: "98%",
    label: "Client Satisfaction",
  },
];

function WhySierra() {
  return (
    <section className="why-sierra">
      <div className="container">
        <div className="why-sierra-heading">
          <div>
            <p className="section-eyebrow">Why Sierra</p>

            <h2>Facility support built around accountability</h2>
          </div>

          <p>
            Managing a commercial property requires more than completing a work
            order. It requires communication, documentation, coordination, and
            dependable follow-through.
          </p>
        </div>

        <div className="advantages-grid">
          {advantages.map((advantage) => (
            <article className="advantage-card" key={advantage.number}>
              <span className="advantage-number">{advantage.number}</span>

              <h3>{advantage.title}</h3>

              <p>{advantage.description}</p>
            </article>
          ))}
        </div>

        <div className="stats-panel">
          <div className="stats-intro">
            <p className="stats-label">Dependable by the numbers</p>

            <h2>Trusted support for busy commercial teams</h2>
          </div>

          <div className="stats-grid">
            {companyStats.map((stat) => (
              <div className="stat-item" key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhySierra;