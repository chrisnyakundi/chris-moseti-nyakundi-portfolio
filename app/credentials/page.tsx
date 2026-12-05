
import Link from "next/link";

const certifications = [
  {
    number: "01",
    title: "Microsoft Power BI Data Analyst Associate",
    provider: "Microsoft",
    year: "2022",
    description:
      "Professional learning in business intelligence, data preparation, data modelling, visualization and analytical reporting using Microsoft Power BI.",
    category: "Business Intelligence",
    image: "/images/certificates/power-bi-certificate.jpg",
  },
  {
    number: "02",
    title: "Angular Software Development",
    provider: "Udemy",
    year: "2023",
    description:
      "Training in Angular application development, component based architecture and building interactive web application interfaces.",
    category: "Software Development",
    image: "/images/certificates/angular-certificate.jpg",
  },
];

export default function CredentialsPage() {
  return (
    <main className="credentials-page">
      <section className="page-hero credentials-hero">
        <div className="page-hero-inner">
          <p className="eyebrow">EDUCATION & CREDENTIALS</p>

          <h1>
            Building knowledge through
            <span> education and continuous learning.</span>
          </h1>

          <p className="page-hero-description">
            My academic background and professional learning have
            provided a foundation in computer science, business
            intelligence, software development and technology.
            I continue to strengthen these capabilities through
            practical projects and professional development.
          </p>

          <div className="page-hero-links">
            <Link href="/experience" className="button button-primary">
              View my experience <span aria-hidden="true">↗</span>
            </Link>

            <Link href="/contact" className="button button-secondary">
              Get in touch
            </Link>
          </div>
        </div>
      </section>

      <section className="section-padding credentials-education">
        <div className="section-heading">
          <p className="eyebrow">ACADEMIC BACKGROUND</p>

          <h2>
            Education that shaped my
            <span> technical foundation.</span>
          </h2>

          <p className="section-intro">
            My academic journey provided the foundation for my
            development across computing, analytical thinking
            and technology based problem solving.
          </p>
        </div>

        <div className="education-card">
          <div className="education-card-icon">
            <span>01</span>
          </div>

          <div className="education-card-content">
            <span className="credential-label">UNDERGRADUATE DEGREE</span>

            <h3>Bachelor of Science in Computer Science</h3>

            <p className="education-institution">
              The Catholic University of Eastern Africa
            </p>

            <p className="education-period">
              August 2020 to September 2024
            </p>

            <p className="education-description">
              Developed an academic foundation in computer science,
              programming, database systems, software development,
              information technology and analytical problem solving.
            </p>

            <div className="education-subjects">
              <span>Data Science</span>
              <span>Programming</span>
              <span>Database Systems</span>
              <span>Software Development</span>
              <span>Information Technology</span>
              <span>Networking</span>
            </div>
          </div>

          <div className="education-status">
            <span>Completed</span>
          </div>
        </div>

        <div className="education-card secondary-education-card">
          <div className="education-card-icon">
            <span>02</span>
          </div>

          <div className="education-card-content">
            <span className="credential-label">SECONDARY EDUCATION</span>

            <h3>Kenya Certificate of Secondary Education</h3>

            <p className="education-institution">
              Nyabigena Boys High School
            </p>

            <p className="education-period">
              January 2015 to November 2019
            </p>

            <p className="education-description">
              Completed secondary education, establishing a foundation
              for further academic development and professional growth.
            </p>
          </div>

          <div className="education-status">
            <span>Completed</span>
          </div>
        </div>
      </section>

      <section className="section-padding credentials-certifications">
        <div className="section-heading">
          <p className="eyebrow">PROFESSIONAL CERTIFICATIONS</p>

          <h2>
            Specialised learning and
            <span> technical development.</span>
          </h2>

          <p className="section-intro">
            Professional training that complements my academic
            background and practical experience in technology.
          </p>
        </div>

        <div className="certification-grid">
          {certifications.map((certificate) => (
            <article className="certification-card" key={certificate.number}>
              <div className="certificate-preview">
                <div className="certificate-preview-inner">
                  <span className="certificate-preview-label">
                    CERTIFICATE
                  </span>

                  <div className="certificate-preview-icon">
                    <span>CN</span>
                  </div>

                  <p className="certificate-preview-provider">
                    {certificate.provider}
                  </p>

                  <h3>{certificate.title}</h3>

                  <span className="certificate-preview-year">
                    {certificate.year}
                  </span>

                  <p className="certificate-preview-placeholder">
                    Certificate image to be added
                  </p>
                </div>
              </div>

              <div className="certification-card-content">
                <span className="certification-category">
                  {certificate.category}
                </span>

                <h3>{certificate.title}</h3>

                <p className="certification-provider">
                  {certificate.provider} · {certificate.year}
                </p>

                <p className="certification-description">
                  {certificate.description}
                </p>

                <span className="certificate-image-status">
                  Certificate image pending
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-padding credentials-development">
        <div className="credentials-development-panel">
          <div className="credentials-development-heading">
            <p className="eyebrow">CONTINUOUS DEVELOPMENT</p>

            <h2>
              Learning that extends beyond
              <span> formal qualifications.</span>
            </h2>

            <p>
              I continue to develop my capabilities through practical
              projects, independent learning, technology exploration
              and professional assignments.
            </p>
          </div>

          <div className="development-list">
            <div>
              <span>01</span>
              <p>Business intelligence and data visualization</p>
            </div>

            <div>
              <span>02</span>
              <p>Software development and application integration</p>
            </div>

            <div>
              <span>03</span>
              <p>Data analysis, research and reporting</p>
            </div>

            <div>
              <span>04</span>
              <p>Technical consulting and digital solutions</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding credentials-closing">
        <p className="eyebrow">LET'S CONNECT</p>

        <h2>
          Knowledge becomes valuable when it
          <span> creates impact.</span>
        </h2>

        <p>
          I am interested in opportunities where my education,
          technical capabilities and professional experience
          can contribute to meaningful outcomes.
        </p>

        <Link href="/contact" className="button button-primary">
          Contact me <span aria-hidden="true">↗</span>
        </Link>
      </section>
    </main>
  );
}
