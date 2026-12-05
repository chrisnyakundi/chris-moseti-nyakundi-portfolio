import Link from "next/link";

const expertise = [
  {
    number: "01",
    title: "Business Intelligence",
    description:
      "Transforming business data into clear dashboards, meaningful reports and practical insights that support better decisions.",
    tags: ["Power BI", "Tableau", "Excel", "Grafana"],
  },
  {
    number: "02",
    title: "Data Analytics & Research",
    description:
      "Working with structured and unstructured data through preparation, analysis, interpretation and evidence based reporting.",
    tags: ["SQL", "Python", "SPSS", "ATLAS.ti"],
  },
  {
    number: "03",
    title: "Software Development",
    description:
      "Developing and supporting digital applications, integrating frontend interfaces with backend services and databases.",
    tags: ["Angular", "PHP", "Java", "SQL Server"],
  },
  {
    number: "04",
    title: "Business & Enterprise Systems",
    description:
      "Supporting business processes through customer relationship management, enterprise systems, reporting and information management.",
    tags: ["CRM", "ERP", "Zoho CRM", "Business Systems"],
  },
  {
    number: "05",
    title: "Customer Experience",
    description:
      "Bringing together technical understanding, communication and service delivery to support customers and improve business interactions.",
    tags: ["Customer Support", "Client Communication", "Problem Solving"],
  },
  {
    number: "06",
    title: "Project & Operations Support",
    description:
      "Contributing to project coordination, operational processes, documentation, troubleshooting and continuous improvement.",
    tags: ["Documentation", "Coordination", "Process Improvement"],
  },
];

const featuredProjects = [
  {
    number: "01",
    title: "Adventure Works Analysis",
    category: "Business Intelligence",
    description:
      "A business analytics demonstration exploring sales performance, customer activity and business trends.",
    tools: "Power BI · Excel",
    folder: "01_Adventure-Works-Analysis",
  },
  {
    number: "02",
    title: "Hospitality Analysis",
    category: "Data Analytics",
    description:
      "An analytical project examining hospitality performance and presenting findings through interactive reporting.",
    tools: "Power BI · Excel",
    folder: "02_Hospitality-Analysis",
  },
  {
    number: "03",
    title: "HR Attrition Analysis",
    category: "People Analytics",
    description:
      "A demonstration of workforce data analysis focused on employee attrition patterns and HR reporting.",
    tools: "Power BI · Excel",
    folder: "03_HR-Attrition-Analysis",
  },
];

export default function Home() {
  return (
    <main>
      <section className="hero" id="home">
        <div className="hero-grid">
          <div className="hero-content">
        

            <h1>
              Connecting data,
              <br />
              technology and
              <br />
              <span>business strategy.</span>
            </h1>

            <p className="hero-description">  
              I am <b>Chris  Nyakundi</b>  , a technology and business
              solutions professional with experience across business
              intelligence, data analytics, software development,
              enterprise systems and customer experience.
            </p>

            <div className="hero-actions">
              <Link href="/projects" className="button button-primary">
                Explore my work <span aria-hidden="true">↗</span>
              </Link>
              <Link href="/contact" className="button button-secondary">
                Get in touch
              </Link>
            </div>

            <div className="hero-socials">
              <a
                href="https://www.linkedin.com/in/chris-nyakundi"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn ↗
              </a>
              <a
                href="https://github.com/chrisnyakundi"
                target="_blank"
                rel="noreferrer"
              >
                GitHub ↗
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-orbit orbit-one" />
            <div className="visual-orbit orbit-two" />

            <div className="profile-placeholder">
            <img
              src="/images/chris-profile.JPEG"
              alt="Chris Moseti Nyakundi"
              className="profile-photo"
            />
          </div>

            <div className="floating-card card-top">
  <span className="floating-card-icon" aria-hidden="true">
    <svg viewBox="0 0 24 24">
      <path d="M4 19V5" />
      <path d="M4 19H21" />
      <path d="m7 15 4-4 3 2 6-7" />
      <path d="M15 6h5v5" />
    </svg>
  </span>
  <div>
    <strong>25+ dashboards</strong>
    <span>Power BI & Tableau</span>
  </div>
</div>

<div className="floating-card card-bottom">
  <span className="floating-card-icon" aria-hidden="true">
    <svg viewBox="0 0 24 24">
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M7 8h10" />
      <path d="M7 12h4" />
      <path d="M7 16h7" />
      <path d="m15 13 2 2 3-4" />
    </svg>
  </span>
  <div>
    <strong>Technology meets business</strong>
    <span>Analysis · Development · Solutions</span>
  </div>
</div>

            <div className="visual-caption">NAIROBI, KENYA</div>
          </div>
        </div>

        <div className="hero-bottom">
          <span>DATA & ANALYTICS</span>
          <span>SOFTWARE DEVELOPMENT</span>
          <span>BUSINESS SOLUTIONS</span>
          <span>CUSTOMER EXPERIENCE</span>
        </div>
      </section>

      <section className="intro-section section-padding" id="about">
        <div className="section-heading">
          <p className="eyebrow">01 / PROFESSIONAL PROFILE</p>
          <h2>
            A multidisciplinary approach to
            <span> solving business challenges.</span>
          </h2>
        </div>

        <div className="intro-grid">
          <p className="intro-lead">
            I bring together analytical thinking, technical capability
            and an understanding of business operations to help
            organisations make informed decisions and deliver effective
            solutions.
          </p>

          <div className="intro-copy">
            <p>
              My background in Computer Science has given me a foundation
              in software development, data management and information
              systems. Through professional and freelance engagements,
              I have applied these skills to analytics, reporting,
              application development, research and customer facing work.
            </p>
            <p>
              I enjoy working at the intersection of people, processes
              and technology, turning complex requirements into useful
              outputs that support everyday business needs.
            </p>
            <Link href="/about" className="text-link">
              More about my background <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="expertise-section section-padding" id="expertise">
        <div className="section-heading section-heading-row">
          <div>
            <p className="eyebrow">02 / AREAS OF EXPERTISE</p>
            <h2>
              Skills that connect
              <span> technology and business.</span>
            </h2>
          </div>
          <Link href="/expertise" className="text-link">
            View all expertise <span aria-hidden="true">↗</span>
          </Link>
        </div>

        <div className="expertise-grid">
          {expertise.map((item) => (
            <article className="expertise-card" key={item.number}>
              <div className="card-number">{item.number}</div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <div className="tag-list">
                {item.tags.map((tag) => (
                  <span className="skill-tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="projects-section section-padding" id="projects">
        <div className="section-heading section-heading-row">
          <div>
            <p className="eyebrow">03 / SELECTED PORTFOLIO WORK</p>
            <h2>
              Practical work.
              <span> Clear presentation.</span>
            </h2>
          </div>
          <Link href="/projects" className="text-link">
            Explore all projects <span aria-hidden="true">↗</span>
          </Link>
        </div>

        <p className="section-intro">
          Explore selected demonstrations from my analytics portfolio,
          alongside dashboards and solutions developed through
          professional engagements.
        </p>

        <div className="project-grid">
          {featuredProjects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className="project-preview">
                <span className="preview-label">PROJECT {project.number}</span>
                <div className="preview-bars" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                  <span />
                  <span />
                </div>
                <span className="preview-category">{project.category}</span>
              </div>

              <div className="project-details">
                <p className="eyebrow">{project.category}</p>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-footer">
                  <span>{project.tools}</span>
                  <a
                    href={`https://github.com/chrisnyakundi/My-data-analytics-portfolio-Chris-BI-Dashboards-/tree/main/${project.folder}`}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`View ${project.title} on GitHub`}
                  >
                    View project ↗
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="experience-section section-padding" id="experience">
        <div className="experience-panel">
          <div>
            <p className="eyebrow">04 / PROFESSIONAL EXPERIENCE</p>
            <h2>
              Experience shaped by
              <span> real business environments.</span>
            </h2>
          </div>
          <div className="experience-copy">
            <p>
              My experience spans freelance analytics and technology
              engagements, software development, customer service and
              IT operations. These environments have strengthened my
              ability to understand requirements, solve problems and
              work with different stakeholders.
            </p>
            <Link href="/experience" className="button button-light">
              Explore my experience <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="contact-section section-padding" id="contact">
        <p className="eyebrow">05 / LET US CONNECT</p>
        <h2>
          Have a project or
          <br />
          opportunity in mind?
        </h2>
        <p>
          I welcome conversations about data, technology, business
          solutions and opportunities to contribute to meaningful work.
        </p>
        <Link href="/contact" className="button button-primary">
          Contact me <span aria-hidden="true">↗</span>
        </Link>
      </section>
    </main>
  );
}