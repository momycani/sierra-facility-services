import { useState } from "react";
import { Link } from "react-router";
import {
  projects,
  type ProjectCategory,
} from "../data/projects";

type ProjectFilter = "All Projects" | ProjectCategory;

const projectFilters: ProjectFilter[] = [
  "All Projects",
  "Maintenance",
  "Repairs",
  "Inspections",
  "Improvements",
];

const deliveryStandards = [
  {
    number: "01",
    title: "Organized Coordination",
    description:
      "Schedules, access requirements, vendors, tenants, and property contacts remain aligned.",
  },
  {
    number: "02",
    title: "Visible Progress",
    description:
      "Clear updates and photographs keep stakeholders informed throughout the work.",
  },
  {
    number: "03",
    title: "Complete Handoff",
    description:
      "Inspections, outstanding items, approvals, and final records are followed through.",
  },
];

function Projects() {
  const [activeFilter, setActiveFilter] =
    useState<ProjectFilter>("All Projects");

  const visibleProjects =
    activeFilter === "All Projects"
      ? projects
      : projects.filter(
          (project) => project.category === activeFilter,
        );

  return (
    <main className="projects-page">
      <section className="page-hero projects-page-hero">
        <div className="container page-hero-content">
          <p className="eyebrow">Our Work</p>

          <h1>Facility projects managed with care and accountability</h1>

          <p>
            Explore examples of commercial maintenance, repairs,
            inspections, property improvements, and coordinated project
            support.
          </p>

          <Link className="button button-primary" to="/contact">
            Discuss Your Project
          </Link>
        </div>
      </section>

      <section className="projects-intro">
        <div className="container projects-intro-grid">
          <div>
            <p className="section-eyebrow">Project Experience</p>

            <h2>From the first walkthrough to final closeout</h2>
          </div>

          <div>
            <p>
              Sierra Facility Services brings structure to projects with
              multiple vendors, occupants, deadlines, inspections, and
              outstanding details.
            </p>

            <p>
              Every assignment is approached with a focus on safe
              execution, practical communication, documented progress,
              and verified completion.
            </p>
          </div>
        </div>
      </section>

      <section className="project-gallery">
        <div className="container">
          <div
            className="project-filters"
            aria-label="Filter projects by category"
          >
            {projectFilters.map((filter) => (
              <button
                className={`project-filter-button ${
                  activeFilter === filter ? "active" : ""
                }`}
                type="button"
                key={filter}
                aria-pressed={activeFilter === filter}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="project-grid" aria-live="polite">
            {visibleProjects.map((project) => (
              <article className="project-card" key={project.title}>
                <div className="project-card-image">
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                  />

                  <span className="project-category">
                    {project.category}
                  </span>
                </div>

                <div className="project-card-content">
                  <div className="project-card-meta">
                    <span>{project.location}</span>
                    <span>{project.propertyType}</span>
                  </div>

                  <h2>{project.title}</h2>

                  <p>{project.description}</p>

                  <div className="project-result">
                    <span aria-hidden="true">✓</span>

                    <p>{project.result}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="project-delivery">
        <div className="container">
          <div className="project-delivery-heading">
            <p className="section-eyebrow">Our Approach</p>

            <h2>What every Sierra project includes</h2>

            <p>
              The scope may change, but the standard for communication,
              documentation, and follow-through does not.
            </p>
          </div>

          <div className="delivery-standards-grid">
            {deliveryStandards.map((standard) => (
              <article
                className="delivery-standard"
                key={standard.number}
              >
                <span>{standard.number}</span>

                <h3>{standard.title}</h3>

                <p>{standard.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="services-cta">
        <div className="container services-cta-content">
          <div>
            <p className="home-cta-label">
              Have work coming up?
            </p>

            <h2>Bring Sierra into the project early.</h2>

            <p>
              Tell us about the property, timeline, service needs, and
              people involved. We will help organize the next steps.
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

export default Projects;