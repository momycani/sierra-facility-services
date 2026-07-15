import { useState, type FormEvent } from "react";

type FormData = {
  name: string;
  company: string;
  email: string;
  phone: string;
  propertyType: string;
  service: string;
  location: string;
  timeline: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormData, string>>;

const initialFormData: FormData = {
  name: "",
  company: "",
  email: "",
  phone: "",
  propertyType: "",
  service: "",
  location: "",
  timeline: "",
  message: "",
};

function Contact() {
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  function updateField(field: keyof FormData, value: string) {
    setFormData((current) => ({
      ...current,
      [field]: value,
    }));

    setErrors((current) => ({
      ...current,
      [field]: "",
    }));
  }

  function validateForm() {
    const nextErrors: FormErrors = {};

    if (!formData.name.trim()) {
      nextErrors.name = "Please enter your name.";
    }

    if (!formData.email.trim()) {
      nextErrors.email = "Please enter your email address.";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (!formData.phone.trim()) {
      nextErrors.phone = "Please enter your phone number.";
    }

    if (!formData.propertyType) {
      nextErrors.propertyType = "Please select a property type.";
    }

    if (!formData.service) {
      nextErrors.service = "Please select a service.";
    }

    if (!formData.location.trim()) {
      nextErrors.location = "Please enter the property location.";
    }

    if (!formData.message.trim()) {
      nextErrors.message = "Please tell us briefly what you need.";
    }

    return nextErrors;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors = validateForm();

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setSubmitted(true);
    setFormData(initialFormData);
    setErrors({});

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  function startAnotherRequest() {
    setSubmitted(false);
  }

  return (
    <main className="contact-page">
      <section className="page-hero contact-page-hero">
        <div className="container page-hero-content">
          <p className="eyebrow">Request Facility Support</p>

          <h1>Tell us what your property needs</h1>

          <p>
            Share a few details about your facility, service concern, or
            upcoming project. Our team will review the request and coordinate
            the appropriate next step.
          </p>
        </div>
      </section>

      <section className="contact-section">
        <div className="container contact-grid">
          <div className="contact-information">
            <p className="section-eyebrow">Contact Sierra</p>

            <h2>Reliable help starts with a clear conversation</h2>

            <p>
              Whether you need recurring maintenance, a property inspection,
              commercial repairs, vendor coordination, or project support,
              provide as much information as you currently have.
            </p>

            <div className="contact-methods">
              <article className="contact-method">
                <span className="contact-method-label">Call</span>

                <a href="tel:7755550147">(775) 555-0147</a>

                <p>Monday through Friday, 7:30 a.m. to 5:00 p.m.</p>
              </article>

              <article className="contact-method">
                <span className="contact-method-label">Email</span>

                <a href="mailto:service@sierrafacilityservices.com">
                  service@sierrafacilityservices.com
                </a>

                <p>General service requests and project inquiries</p>
              </article>

              <article className="contact-method">
                <span className="contact-method-label">Service Area</span>

                <strong>Reno and Northern Nevada</strong>

                <p>
                  Reno, Sparks, Carson City, Fernley, Dayton, Minden, and
                  Gardnerville
                </p>
              </article>
            </div>

            <aside className="contact-response-note">
              <span aria-hidden="true">24</span>

              <div>
                <h3>Responsive coordination</h3>

                <p>
                  Service requests are reviewed promptly so property teams
                  receive clear expectations and next steps.
                </p>
              </div>
            </aside>
          </div>

          <div className="quote-form-panel">
            {submitted ? (
              <div className="form-success" role="status">
                <span className="form-success-icon" aria-hidden="true">
                  ✓
                </span>

                <p className="section-eyebrow">Request Received</p>

                <h2>Thank you for contacting Sierra.</h2>

                <p>
                  Your facility request has been recorded. A member of the
                  Sierra Facility Services team will review the information and
                  follow up with the appropriate next step.
                </p>

                <button
                  className="button button-primary"
                  type="button"
                  onClick={startAnotherRequest}
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <>
                <div className="quote-form-heading">
                  <p className="section-eyebrow">Request a Quote</p>

                  <h2>Property and service details</h2>

                  <p>
                    Fields marked with an asterisk are required.
                  </p>
                </div>

                <form className="quote-form" onSubmit={handleSubmit} noValidate>
                  <div className="form-row">
                    <div className="form-field">
                      <label htmlFor="name">
                        Name <span aria-hidden="true">*</span>
                      </label>

                      <input
                        id="name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={formData.name}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={
                          errors.name ? "name-error" : undefined
                        }
                        onChange={(event) =>
                          updateField("name", event.target.value)
                        }
                      />

                      {errors.name && (
                        <p className="form-error" id="name-error">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div className="form-field">
                      <label htmlFor="company">Company</label>

                      <input
                        id="company"
                        name="company"
                        type="text"
                        autoComplete="organization"
                        value={formData.company}
                        onChange={(event) =>
                          updateField("company", event.target.value)
                        }
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-field">
                      <label htmlFor="email">
                        Email <span aria-hidden="true">*</span>
                      </label>

                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={formData.email}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={
                          errors.email ? "email-error" : undefined
                        }
                        onChange={(event) =>
                          updateField("email", event.target.value)
                        }
                      />

                      {errors.email && (
                        <p className="form-error" id="email-error">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div className="form-field">
                      <label htmlFor="phone">
                        Phone <span aria-hidden="true">*</span>
                      </label>

                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        value={formData.phone}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={
                          errors.phone ? "phone-error" : undefined
                        }
                        onChange={(event) =>
                          updateField("phone", event.target.value)
                        }
                      />

                      {errors.phone && (
                        <p className="form-error" id="phone-error">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-field">
                      <label htmlFor="propertyType">
                        Property Type <span aria-hidden="true">*</span>
                      </label>

                      <select
                        id="propertyType"
                        name="propertyType"
                        value={formData.propertyType}
                        aria-invalid={Boolean(errors.propertyType)}
                        aria-describedby={
                          errors.propertyType
                            ? "property-type-error"
                            : undefined
                        }
                        onChange={(event) =>
                          updateField("propertyType", event.target.value)
                        }
                      >
                        <option value="">Select a property type</option>
                        <option value="Retail">Retail</option>
                        <option value="Office">Office</option>
                        <option value="Industrial">Industrial</option>
                        <option value="Managed Community">
                          Managed Community
                        </option>
                        <option value="Mixed Use">Mixed Use</option>
                        <option value="Other">Other</option>
                      </select>

                      {errors.propertyType && (
                        <p className="form-error" id="property-type-error">
                          {errors.propertyType}
                        </p>
                      )}
                    </div>

                    <div className="form-field">
                      <label htmlFor="service">
                        Service Needed <span aria-hidden="true">*</span>
                      </label>

                      <select
                        id="service"
                        name="service"
                        value={formData.service}
                        aria-invalid={Boolean(errors.service)}
                        aria-describedby={
                          errors.service ? "service-error" : undefined
                        }
                        onChange={(event) =>
                          updateField("service", event.target.value)
                        }
                      >
                        <option value="">Select a service</option>
                        <option value="Preventive Maintenance">
                          Preventive Maintenance
                        </option>
                        <option value="Property Inspection">
                          Property Inspection
                        </option>
                        <option value="Commercial Repair">
                          Commercial Repair
                        </option>
                        <option value="Exterior Property Care">
                          Exterior Property Care
                        </option>
                        <option value="Vendor Coordination">
                          Vendor Coordination
                        </option>
                        <option value="Project Closeout Support">
                          Project Closeout Support
                        </option>
                        <option value="Other">Other</option>
                      </select>

                      {errors.service && (
                        <p className="form-error" id="service-error">
                          {errors.service}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-field">
                      <label htmlFor="location">
                        Property Location <span aria-hidden="true">*</span>
                      </label>

                      <input
                        id="location"
                        name="location"
                        type="text"
                        placeholder="City or property address"
                        value={formData.location}
                        aria-invalid={Boolean(errors.location)}
                        aria-describedby={
                          errors.location ? "location-error" : undefined
                        }
                        onChange={(event) =>
                          updateField("location", event.target.value)
                        }
                      />

                      {errors.location && (
                        <p className="form-error" id="location-error">
                          {errors.location}
                        </p>
                      )}
                    </div>

                    <div className="form-field">
                      <label htmlFor="timeline">Preferred Timeline</label>

                      <select
                        id="timeline"
                        name="timeline"
                        value={formData.timeline}
                        onChange={(event) =>
                          updateField("timeline", event.target.value)
                        }
                      >
                        <option value="">Select a timeline</option>
                        <option value="As soon as possible">
                          As soon as possible
                        </option>
                        <option value="Within one week">Within one week</option>
                        <option value="Within one month">
                          Within one month
                        </option>
                        <option value="Planning ahead">Planning ahead</option>
                        <option value="Ongoing service">Ongoing service</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-field">
                    <label htmlFor="message">
                      Tell Us What You Need <span aria-hidden="true">*</span>
                    </label>

                    <textarea
                      id="message"
                      name="message"
                      rows={6}
                      placeholder="Describe the property concern, project, service request, or support needed."
                      value={formData.message}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={
                        errors.message ? "message-error" : undefined
                      }
                      onChange={(event) =>
                        updateField("message", event.target.value)
                      }
                    />

                    {errors.message && (
                      <p className="form-error" id="message-error">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    className="button button-primary form-submit-button"
                    type="submit"
                  >
                    Submit Request
                  </button>

                  <p className="form-disclaimer">
                    This portfolio demonstration form does not transmit personal
                    information to a live company.
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      </section>

      <section className="contact-expectations">
        <div className="container contact-expectations-grid">
          <div>
            <p className="section-eyebrow">What Happens Next</p>

            <h2>A clear path from inquiry to service</h2>
          </div>

          <div className="expectation-steps">
            <article>
              <span>01</span>

              <div>
                <h3>Request Review</h3>
                <p>
                  We review the property, service type, location, timing, and
                  information provided.
                </p>
              </div>
            </article>

            <article>
              <span>02</span>

              <div>
                <h3>Follow-Up Conversation</h3>
                <p>
                  We clarify the scope, site access, priorities, and any
                  scheduling considerations.
                </p>
              </div>
            </article>

            <article>
              <span>03</span>

              <div>
                <h3>Recommended Next Step</h3>
                <p>
                  You receive clear expectations for scheduling, coordination,
                  service, or an on-site review.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Contact;