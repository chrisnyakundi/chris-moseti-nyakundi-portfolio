
import Link from "next/link";

const experiences = [
  {
    number: "01",
    period: "January 2024 to Present",
    role: "Contractual Business intelligence & Data analytics developer | Project Analyst | Technical Consultant",
    organisation: "Independent Contractors , Remote and Contractual Engagements",
    overview:
      "Delivering technical consulting, business intelligence, data analytics, research and project support services through freelance and remote client engagements.",
    achievements: [
      "Developed more than 25 PowerBI Projects, 25+ Tableau projects, over 60 Advanced Excel projects and 20+ SQL for analytical reporting and business performance monitoring.",
      "Completed more than 20 freelance projects and contractual assignments across different client requirements.",
      "Worked with datasets containing more than 500,000 records, supporting data preparation, analysis and reporting.",
      "Automated reporting and data preparation workflows to reduce repetitive manual tasks.",
      "Delivered research, technical documentation, analytical reports and data visualization outputs for remote engagements.",
    ],
    technologies: [
      "Power BI",
      "Tableau",
      "Excel",
      "SQL",
      "Python",
      "SPSS",
      "Data Analysis",
    ],
  },
  {
    number: "02",
    period: "May 2023 to August 2023",
    role: "Software Developer",
    organisation: "Izone Limited",
    overview:
      "Contributed to the development and improvement of web application functionality, working with Angular interfaces, backend APIs and SQL Server databases alongside senior developers.",
    achievements: [
      "Developed and improved approximately 10 Angular features, modules and components across two software projects.",
      "Built user registration and login interfaces to support application functionality.",
      "Integrated Angular forms with backend APIs to submit and retrieve information from SQL Server databases.",
      "Tested API requests and responses, database connectivity and frontend to backend communication.",
      "Identified and resolved application issues involving form validation, authentication, data submission and database integration.",
      "Collaborated with senior developers to review corrections, test features and support demonstrations and delivery.",
    ],
    technologies: [
      "Angular",
      "TypeScript",
      "PHP",
      "SQL Server",
      "REST APIs",
      "Frontend Development",
      "Software Testing",
    ],
  },
  {
    number: "03",
    period: "January 2020 to August 2020",
    role: "Associate Manager",
    organisation: "Kawifi Internet Café and Innovation Hub",
    overview:
      "Supported daily business operations, coordinated resources and assisted customers while contributing to ICT services and activities at the innovation hub.",
    achievements: [
      "Coordinated daily operational activities and supported the effective use of business resources.",
      "Assisted customers with internet services, computer applications and general ICT related enquiries.",
      "Supported troubleshooting of computer systems, connectivity and other technical issues.",
      "Maintained operational records and supported the organization of business information.",
      "Assisted with ICT learning activities, workshops and customer support initiatives.",
    ],
    technologies: [
      "ICT Support",
      "Customer Service",
      "Operations",
      "Troubleshooting",
      "Microsoft Office",
    ],
  },
];

export default function ExperiencePage() {
  return (
    <main className="experience-page">

      <section className="page-hero experience-hero">
        <div className="page-hero-inner">
          <p className="eyebrow">PROFESSIONAL EXPERIENCE</p>

          <h1>
            Experience built through
            <span> technology, analysis and delivery.</span>
          </h1>

          <p className="page-hero-description">
            My professional journey includes freelance technical
            consulting, software development and business operations.
            These experiences have strengthened my ability to solve
            problems, work with technology and contribute to practical
            business outcomes.
          </p>

          <div className="page-hero-links">
            <Link href="/projects" className="button button-primary">
              Explore my projects <span aria-hidden="true">↗</span>
            </Link>

            <Link href="/contact" className="button button-secondary">
              Contact me
            </Link>
          </div>
        </div>
      </section>

      <section className="section-padding experience-summary">
        <div className="experience-summary-grid">
          <div>
            <p className="eyebrow">CAREER OVERVIEW</p>
            <h2>
              A multidisciplinary background with
              <span> practical experience.</span>
            </h2>
          </div>

          <div>
            <p>
              My experience spans analytical assignments, software
              application development, technical support and business
              operations. Across these roles, I have worked with
              different teams, technologies and business requirements.
            </p>

            <p>
              I bring a combination of technical knowledge, analytical
              thinking, communication and a practical approach to
              completing professional assignments.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding experience-timeline-section">
        <div className="section-heading">
          <p className="eyebrow">CAREER HISTORY</p>

          <h2>
            My professional
            <span> journey.</span>
          </h2>

          <p className="section-intro">
            An overview of my professional roles, contributions
            and the skills developed through each experience.
          </p>
        </div>

        <div className="experience-timeline">
          {experiences.map((experience) => (
            <article
              className="experience-entry"
              key={experience.number}
            >
              <div className="experience-entry-marker">
                <span>{experience.number}</span>
              </div>

              <div className="experience-entry-content">
                <div className="experience-entry-heading">
                  <span className="experience-period">
                    {experience.period}
                  </span>

                  <h3>{experience.role}</h3>

                  <p className="experience-organisation">
                    {experience.organisation}
                  </p>
                </div>

                <p className="experience-overview">
                  {experience.overview}
                </p>

                <div className="experience-achievements">
                  <h4>Key contributions and achievements</h4>

                  <ul>
                    {experience.achievements.map((achievement) => (
                      <li key={achievement}>{achievement}</li>
                    ))}
                  </ul>
                </div>

                <div className="experience-technologies">
                  {experience.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-padding experience-skills">
        <div className="section-heading">
          <p className="eyebrow">SKILLS DEVELOPED</p>

          <h2>
            Capabilities strengthened through
            <span> professional experience.</span>
          </h2>
        </div>

        <div className="experience-skills-grid">
          <div>
            <span>01</span>
            <h3>Analytical Thinking</h3>
            <p>
              Working with data, interpreting information and
              communicating meaningful findings.
            </p>
          </div>

          <div>
            <span>02</span>
            <h3>Technical Problem Solving</h3>
            <p>
              Investigating application issues, testing integrations
              and supporting practical technology solutions.
            </p>
          </div>

          <div>
            <span>03</span>
            <h3>Project Delivery</h3>
            <p>
              Managing assignments, preparing deliverables and
              working towards agreed project requirements.
            </p>
          </div>

          <div>
            <span>04</span>
            <h3>Communication & Collaboration</h3>
            <p>
              Working with clients, colleagues and customers
              across different professional environments.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding experience-closing">
        <p className="eyebrow">THE NEXT OPPORTUNITY</p>

        <h2>
          Ready to contribute experience,
          <span> knowledge and fresh ideas.</span>
        </h2>

        <p>
          I welcome opportunities to contribute to organizations
          and projects that value technology, analytical thinking,
          collaboration and continuous improvement.
        </p>

        <Link href="/contact" className="button button-primary">
          Let's connect <span aria-hidden="true">↗</span>
        </Link>
      </section>

    </main>
  );
}
