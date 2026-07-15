import { Link } from "react-router";

const projectResults = [
  "Completed work without interrupting tenant operations",
  "Coordinated multiple specialty service vendors",
  "Provided photographic updates and closeout documentation",
];

function FeaturedProject() {
  return (
    <section className="featured-project">
      <div className="container featured-project-grid">
        <div className="featured-project-image">
          <img
            src="/images/featured-project.jpg"
            alt="Maintenance technicians repairing the exterior of a commercial building"
          />

          <div className="project-image-badge">
            <strong>14 Days</strong>
            <span>Project turnaround</span>
          </div>
        </div>

        <div className="featured-project-content">
          <p className="section-eyebrow">Featured Project</p>

          <h2>Exterior restoration for an occupied retail property</h2>

          <p className="project-location">
            Reno, Nevada | Commercial Retail
          </p>

          <p>
            Sierra Facility Services coordinated exterior repairs, surface
            preparation, painting, access equipment, vendor scheduling, and
            final inspections for a busy multi-tenant property.
          </p>

          <p>
            Work was carefully phased to maintain safe customer access and
            minimize disruption to daily business operations.
          </p>

          <ul className="project-results">
            {projectResults.map((result) => (
              <li key={result}>{result}</li>
            ))}
          </ul>

          <Link className="button button-primary" to="/projects">
            View Our Projects
          </Link>
        </div>
      </div>

      <div className="container">
        <blockquote className="client-testimonial">
          <span className="quote-mark" aria-hidden="true">
            “
          </span>

          <div>
            <p>
              Sierra kept every moving part organized and communicated clearly
              throughout the project. The property remained accessible, the
              work was completed on schedule, and we received everything needed
              for our records.
            </p>

            <footer>
              <strong>Jordan Matthews</strong>
              <span>Commercial Property Manager</span>
            </footer>
          </div>
        </blockquote>
      </div>
    </section>
  );
}

export default FeaturedProject;