
import Link from "next/link";

const expertiseAreas = [
  {
    number: "01",
    category: "DATA & ANALYTICS",
    title: "Business Intelligence & Data Analytics",
    description:
      "Turning complex datasets into meaningful business insights through data analysis, interactive dashboards, reporting and visual storytelling.",
    capabilities: [
      "Business intelligence and dashboard development",
      "Data cleaning and transformation",
      "Exploratory and descriptive data analysis",
      "KPI monitoring and performance reporting",
      "Data visualization and presentation",
    ],
    tools: ["Power BI", "Tableau", "Excel", "SPSS"],
  },
  {
    number: "02",
    category: "SOFTWARE & TECHNOLOGY",
    title: "Software Development",
    description:
      "Developing and supporting practical software solutions, with experience connecting frontend interfaces to backend services and databases.",
    capabilities: [
      "Web application development",
      "Frontend development and interface design",
      "API integration and testing",
      "Database connectivity and data retrieval",
      "Application troubleshooting and quality assurance",
    ],
    tools: ["Angular", "PHP", "Python", "Java", "SQL Server"],
  },
  {
    number: "03",
    category: "BUSINESS SOLUTIONS",
    title: "Technical Consulting & Digital Solutions",
    description:
      "Understanding business requirements and translating them into practical technology solutions that support operations and organizational objectives.",
    capabilities: [
      "Technical research and requirements analysis",
      "Technology solution assessment",
      "Digital process improvement",
      "Technical documentation",
      "Solution testing and implementation support",
    ],
    tools: ["Technical Research", "Documentation", "Problem Solving"],
  },
  {
    number: "04",
    category: "PROJECT DELIVERY",
    title: "Project Support & Research",
    description:
      "Supporting projects through structured research, information management, analysis, documentation and coordinated delivery.",
    capabilities: [
      "Research design and information gathering",
      "Survey and interview data preparation",
      "Data interpretation and reporting",
      "Project documentation and coordination",
      "Quality checks and deliverable preparation",
    ],
    tools: ["Microsoft Excel", "Microsoft Forms", "SPSS", "Atlas.ti"],
  },
  {
    number: "05",
    category: "CUSTOMER EXPERIENCE",
    title: "Customer Service & Relationship Management",
    description:
      "Combining communication, analytical thinking and technical knowledge to understand customer needs and support effective service delivery.",
    capabilities: [
      "Customer enquiry and request handling",
      "Customer relationship support",
      "Service issue resolution",
      "Product and service guidance",
      "Professional communication and client support",
    ],
    tools: ["Customer Support", "Communication", "Service Delivery"],
  },
  {
    number: "06",
    category: "BUSINESS OPERATIONS",
    title: "Operations & Process Improvement",
    description:
      "Supporting efficient business operations through organized workflows, operational coordination, resource management and continuous improvement.",
    capabilities: [
      "Operational coordination",
      "Process monitoring and improvement",
      "Information and records management",
      "Resource and task coordination",
      "Operational problem solving",
    ],
    tools: ["Microsoft Office", "Reporting", "Process Analysis"],
  },
];

const approach = [
  {
    number: "01",
    title: "Understand",
    description:
      "Understand the business challenge, stakeholder needs and intended outcomes.",
  },
  {
    number: "02",
    title: "Analyse",
    description:
      "Evaluate available information, identify gaps and explore practical solutions.",
  },
  {
    number: "03",
    title: "Develop",
    description:
      "Apply the right technical, analytical or operational approach to the problem.",
  },
  {
    number: "04",
    title: "Deliver",
    description:
      "Present practical outcomes, document the work and support continuous improvement.",
  },
];

export default function ExpertisePage() {
  return (
    <main className="expertise-page">

      <section className="page-hero expertise-hero">
        <div className="page-hero-inner">
          <p className="eyebrow">EXPERTISE & SERVICES</p>

          <h1>
            Combining technology, data and business
            <span> to create value.</span>
          </h1>

          <p className="page-hero-description">
            My professional capabilities span business intelligence,
            software development, technical consulting, research,
            project support and customer experience. I bring together
            analytical thinking and practical technology skills to
            address real business challenges.
          </p>

          <div className="page-hero-links">
            <Link href="/projects" className="button button-primary">
              Explore my projects <span aria-hidden="true">↗</span>
            </Link>

            <Link href="/contact" className="button button-secondary">
              Discuss an opportunity
            </Link>
          </div>
        </div>
      </section>

      <section className="section-padding expertise-overview">
        <div className="expertise-overview-grid">
          <div>
            <p className="eyebrow">MY PROFESSIONAL CAPABILITIES</p>
            <h2 className="expertise-overview-title">
              A broad skill set for today's
              <span> technology driven business environment.</span>
            </h2>
          </div>

          <div className="expertise-overview-copy">
            <p>
              I bring together technical knowledge, data driven
              thinking and business awareness to support different
              organizational needs.
            </p>

            <p>
              From developing analytical dashboards and supporting
              software applications to assisting customers and
              coordinating projects, my experience allows me to
              contribute across different professional environments.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding expertise-services">
        <div className="section-heading">
          <p className="eyebrow">AREAS OF EXPERTISE</p>

          <h2>
            Where my skills and experience
            <span> create impact.</span>
          </h2>

          <p className="section-intro">
            Explore the professional areas where I can contribute
            technical expertise, analytical capabilities and
            business focused solutions.
          </p>
        </div>

        <div className="expertise-service-grid">
          {expertiseAreas.map((area) => (
            <article className="expertise-service-card" key={area.number}>
              <div className="expertise-card-top">
                <span className="card-number">{area.number}</span>
                <span className="expertise-category">{area.category}</span>
              </div>

              <h3>{area.title}</h3>

              <p className="expertise-description">
                {area.description}
              </p>

              <div className="expertise-capabilities">
                <h4>Core capabilities</h4>

                <ul>
                  {area.capabilities.map((capability) => (
                    <li key={capability}>{capability}</li>
                  ))}
                </ul>
              </div>

              <div className="expertise-tools">
                {area.tools.map((tool) => (
                  <span key={tool}>{tool}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-padding expertise-approach">
        <div className="section-heading">
          <p className="eyebrow">HOW I APPROACH MY WORK</p>

          <h2>
            From understanding challenges
            <span> to delivering solutions.</span>
          </h2>

          <p className="section-intro">
            I approach professional assignments with a structured
            process that emphasizes understanding, analytical
            thinking, quality and practical outcomes.
          </p>
        </div>

        <div className="expertise-approach-grid">
          {approach.map((step) => (
            <article className="expertise-approach-card" key={step.number}>
              <span>{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-padding expertise-closing">
        <p className="eyebrow">LET'S WORK TOGETHER</p>

        <h2>
          Have a project, business challenge or
          <span> professional opportunity?</span>
        </h2>

        <p>
          I am open to opportunities where I can apply my technical,
          analytical and business skills to support meaningful work
          and deliver practical results.
        </p>

        <Link href="/contact" className="button button-primary">
          Get in touch <span aria-hidden="true">↗</span>
        </Link>
      </section>

    </main>
  );
}
