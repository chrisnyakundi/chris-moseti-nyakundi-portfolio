
import Link from "next/link";

const contactLinks = [
  {
    label: "LinkedIn",
    detail: "Connect professionally",
    href: "https://www.linkedin.com/in/chris-nyakundi",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 9v10" />
        <path d="M5 5.5v.1" />
        <path d="M10 19v-6a4 4 0 0 1 8 0v6" />
        <path d="M10 10v9" />
      </svg>
    ),
  },
  {
    label: "GitHub",
    detail: "Explore my projects",
    href: "https://github.com/chrisnyakundi",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M9 19c-4.3 1.4-4.3-2.5-6-3" />
        <path d="M15 21v-3.5a3 3 0 0 0-.8-2.3c2.7-.3 5.5-1.3 5.5-6A4.7 4.7 0 0 0 18.5 6a4.3 4.3 0 0 0-.1-3s-1-.3-3.4 1.3a11.8 11.8 0 0 0-6 0C6.6 2.7 5.6 3 5.6 3a4.3 4.3 0 0 0-.1 3 4.7 4.7 0 0 0-1.2 3.2c0 4.7 2.8 5.7 5.5 6A3 3 0 0 0 9 17.5V21" />
      </svg>
    ),
  },
];

export default function ContactPage() {
  return (
    <main className="contact-page">
      <section className="contact-hero">
        <div className="contact-hero-inner">
          <div className="contact-copy">
            <span className="contact-eyebrow">
              GET IN TOUCH
            </span>

            <h1>
              Let’s create
              <br />
              something <span>meaningful.</span>
            </h1>

            <p className="contact-intro">
              Whether you have a project in mind, an opportunity to discuss,
              or simply want to exchange ideas, I would be glad to hear from
              you.
            </p>

            <a
              href="mailto:chrisnyakundi20@gmail.com?subject=Professional%20Enquiry"
              className="contact-primary-button"
            >
              Send me an email
              <span aria-hidden="true">↗</span>
            </a>

            <div className="contact-availability">
              <span className="availability-indicator" />
              Open to meaningful opportunities and collaborations
            </div>
          </div>

          <div className="contact-side">
            <div className="contact-panel">
              <span className="contact-panel-label">START A CONVERSATION</span>

              <div className="contact-panel-heading">
                <h2>Let’s connect.</h2>
                <span className="contact-panel-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M4 7.5 12 13l8-5.5" />
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                  </svg>
                </span>
              </div>

              <p>
                I welcome conversations around technology, data, business
                solutions, research and professional opportunities.
              </p>
              <span className="contact-eyebrow">
              Tel: +254 743687770 / +254 769086113
            </span>
              <div className="contact-panel-divider" />

              <span className="contact-panel-label">BASED IN</span>
              <div className="contact-location">
                <span className="location-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
                    <circle cx="12" cy="10" r="2.5" />
                  </svg>
                </span>
                <div>
                  <strong>Nairobi, Kenya</strong>
                  <span>Available for remote collaboration</span>
                </div>
              </div>
            </div>

            <div className="contact-decoration contact-decoration-one" />
            <div className="contact-decoration contact-decoration-two" />
          </div>
        </div>
      </section>

      <section className="contact-connect-section">
        <div className="contact-connect-inner">
          <div className="contact-connect-heading">
            <span className="contact-eyebrow">
              <span className="contact-eyebrow-line" />
              FIND ME ONLINE
            </span>
            <h2>Continue the conversation.</h2>
            <p>
              You can also explore my professional background and work through
              the platforms below.
            </p>
          </div>

          <div className="contact-social-grid">
            {contactLinks.map((item) => (
              <a
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="contact-social-card"
                key={item.label}
              >
                <span className="contact-social-icon">{item.icon}</span>
                <span className="contact-social-copy">
                  <strong>{item.label}</strong>
                  <small>{item.detail}</small>
                </span>
                <span className="contact-social-arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-closing">
        <div>
          <span className="contact-closing-label">THE NEXT STEP STARTS HERE</span>
          <h2>Have an idea worth exploring?</h2>
          <p>Let’s turn the right conversation into practical impact.</p>
        </div>
        <Link href="/" className="contact-home-link">
          Back to homepage <span aria-hidden="true">↗</span>
        </Link>
      </section>
    </main>
  );
}
