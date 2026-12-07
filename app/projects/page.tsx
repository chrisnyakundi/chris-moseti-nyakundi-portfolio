
"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect } from "react";

const expertise = [
  {
    number: "01",
    title: "Business Intelligence & Visualization",
    description:
      "Developing interactive dashboards, KPI scorecards and reporting solutions that transform complex business data into actionable insights.",
    tags: [
      "Power BI",
      "Tableau",
      "Looker Studio",
      "Metabase",
      "Apache Superset",
      "Grafana",
      "DAX",
      "Data Storytelling",
      "Semantic Modelling",
    ],
  },
  {
    number: "02",
    title: "Advanced Excel & Automation",
    description:
      "Building advanced analytical models, automating reporting processes and performing complex calculations to improve efficiency and accuracy.",
    tags: [
      "Power Query",
      "Power Pivot",
      "PivotTables",
      "PivotCharts",
      "XLOOKUP",
      "INDEX/MATCH",
      "SUMIFS",
      "COUNTIFS",
      "Dynamic Arrays",
      "VBA & Macros",
      "What If Analysis",
    ],
  },
  {
    number: "03",
    title: "SQL & Data Platforms",
    description:
      "Querying, managing and analysing relational databases and modern data platforms to support business intelligence and analytical workloads.",
    tags: [
      "SQL Server",
      "Microsoft Access",
      "PostgreSQL",
      "MongoDB",
      "Snowflake",
      "Databricks",
      "ClickHouse",
      "Amazon Redshift",
      "CTEs",
      "Window Functions",
    ],
  },
  {
    number: "04",
    title: "Data Engineering & Quality",
    description:
      "Preparing reliable analytical datasets through extraction, transformation, validation, reconciliation and structured data management.",
    tags: [
      "ETL / ELT",
      "Data Cleaning",
      "Data Profiling",
      "Data Validation",
      "Data Transformation",
      "Deduplication",
      "Data Reconciliation",
      "CSV / Excel Ingestion",
      "Star Schema",
      "Dimensional Modelling",
    ],
  },
  {
    number: "05",
    title: "Data Science & Statistical Analytics",
    description:
      "Applying statistical methods, exploratory data analysis and machine learning concepts to identify patterns, evaluate performance and support evidence based decisions.",
    tags: [
      "Python",
      "R",
      "Jupyter Notebook",
      "Anaconda",
      "Google Colab",
      "Regression",
      "Correlation",
      "Forecasting",
      "ANOVA",
      "Hypothesis Testing",
      "Orange ML",
    ],
  },
  {
    number: "06",
    title: "Research & Statistical Analysis",
    description:
      "Supporting quantitative and qualitative research through survey analysis, statistical reporting, research design and interpretation of findings.",
    tags: [
      "IBM SPSS",
      "SAS",
      "Stata",
      "SurveyCTO",
      "ATLAS.ti",
      "Survey Analysis",
      "Qualitative Coding",
      "Mixed Methods Research",
      "Statistical Reporting",
    ],
  },
  {
    number: "07",
    title: "Enterprise Systems & Business Applications",
    description:
      "Working with business applications, CRM platforms and ERP environments to support reporting, information management and operational processes.",
    tags: [
      "Zoho CRM",
      "CRM Reporting",
      "SAP ERP",
      "Oracle NetSuite",
      "Microsoft Dynamics 365",
      "ERP Data Analysis",
      "Microsoft Project",
      "ProjectLibre",
      "Primavera",
      "Microsoft Office",
    ],
  },
  {
    number: "08",
    title: "Web Development & E-commerce",
    description:
      "Developing and maintaining e-commerce platforms, customising online stores and integrating digital solutions to improve performance and customer experience.",
    tags: [
      "Shopify",
      "Theme Customisation",
      "App Development",
      "REST APIs",
      "Store Migrations",
      "Platform Upgrades",
      "SEO Optimisation",
      "Google Merchant Center",
      "Performance Optimisation",
      "Testing & Releases",
    ],
  },
  {
    number: "09",
    title: "Software Development, Databases & Design",
    description:
      "Building database driven applications, integrating APIs and designing digital interfaces that connect technical functionality with user requirements.",
    tags: [
      "Angular",
      "PHP",
      "ASP.NET",
      "Java",
      "C++",
      "SQL",
      "API Integration",
      "SSRS",
      "Postman",
      "AWS Databases",
      "Figma",
      "Adobe XD",
      "AutoCAD",
      "Canva",
      "Napkin AI",
      "UI/UX Prototyping",
    ],
  },
  {
    number: "10",
    title: "AI Training & Data Evaluation",
    description:
      "Supporting AI development through structured data annotation, response assessment, instruction following evaluation and quality assurance.",
    tags: [
      "AI Training",
      "Data Annotation",
      "Response Assessment",
      "Instruction Following",
      "Quality Review",
      "Structured Feedback",
      "Model Evaluation",
    ],
  },
  {
    number: "11",
    title: "Customer Experience & Business Support",
    description:
      "Combining technical knowledge, customer service and problem solving to support clients, resolve issues and improve service delivery.",
    tags: [
      "Customer Support",
      "Client Communication",
      "Technical Troubleshooting",
      "Problem Solving",
      "Stakeholder Engagement",
      "Service Delivery",
    ],
  },
  {
    number: "12",
    title: "Project & Operations Support",
    description:
      "Contributing to project implementation, operational coordination, documentation and continuous improvement across business and technology environments.",
    tags: [
      "Project Coordination",
      "Documentation",
      "Process Improvement",
      "Microsoft Project",
      "Requirements Analysis",
      "Operational Support",
      "Team Collaboration",
    ],
  },
];

const featuredProjects = [
  {
    number: "01",
    title: "Adventure Works Analysis",
    category: "Business Intelligence",
    description:
      "An interactive business intelligence project examining sales performance, customer behaviour, product performance and business trends.",
    tools: "Power BI · Excel · Tableau",
    image: "/images/projects/Adventure-Works-Analysis.png",
    folder: "01_Adventure-Works-Analysis",
  },
  {
    number: "02",
    title: "Blinkit Sales Dashboard",
    category: "Sales Analytics",
    description:
      "A sales analytics project exploring product performance, outlet characteristics, customer purchasing patterns and business performance indicators.",
    tools: "Power BI · Excel · Tableau",
    image: "/images/projects/Blinkit-Sales-Dashboard.png",
    folder: "05_Blinkit-Sales-Dashboard",
  },
  {
    number: "03",
    title: "BMW Sales Analytics",
    category: "Business Analytics",
    description:
      "A data analytics project examining automotive sales performance, business trends and key indicators through interactive reporting.",
    tools: "Power BI · Excel · Tableau",
    image: "/images/projects/BMW-Sales-Analytics.png",
    folder: "13_BMW-Sales-Analytics",
  },
];

export default function Home() {
  useEffect(() => {
    const elements = document.querySelectorAll("[data-reveal]");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <main>
      {/* HERO SECTION */}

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
              I am <b>Chris Nyakundi</b>, a technology and business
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

      {/* PROFESSIONAL PROFILE */}

      <section className="intro-section section-padding" id="about">
        <div className="section-heading" data-reveal>
          <p className="eyebrow">01 / PROFESSIONAL PROFILE</p>

          <h2>
            A multidisciplinary approach to
            <span> solving business challenges.</span>
          </h2>
        </div>

        <div className="intro-grid">
          <p className="intro-lead" data-reveal>
            I bring together analytical thinking, technical capability
            and an understanding of business operations to help
            organisations make informed decisions and deliver effective
            solutions.
          </p>

          <div className="intro-copy" data-reveal>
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

      {/* AREAS OF EXPERTISE */}

      <section className="expertise-section section-padding" id="expertise">
        <div
          className="section-heading section-heading-row"
          data-reveal
        >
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

        <p className="section-intro" data-reveal>
          A broad technical foundation spanning business intelligence,
          advanced analytics, software engineering, enterprise systems,
          research and digital business solutions.
        </p>

        <div className="expertise-grid">
          {expertise.map((item, index) => (
            <article
              className="expertise-card"
              key={item.number}
              data-reveal
              style={{
                transitionDelay: `${(index % 3) * 100}ms`,
              }}
            >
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

      {/* SELECTED PORTFOLIO WORK */}

      <section className="projects-section section-padding" id="projects">
        <div
          className="section-heading section-heading-row"
          data-reveal
        >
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

        <p className="section-intro" data-reveal>
          Explore selected demonstrations from my analytics portfolio,
          alongside dashboards and solutions developed through
          professional engagements.
        </p>

        <div className="project-grid">
          {featuredProjects.map((project, index) => (
            <article
              className="project-card"
              key={project.number}
              data-reveal
              style={{
                transitionDelay: `${index * 130}ms`,
              }}
            >
              <div className="project-preview">
                <Image
                  src={project.image}
                  alt={`${project.title} dashboard preview`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1100px) 50vw, 33vw"
                  className="project-image"
                />

                <span className="preview-label">
                  PROJECT {project.number}
                </span>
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

      {/* PROFESSIONAL EXPERIENCE */}

      <section className="experience-section section-padding" id="experience">
        <div className="experience-panel" data-reveal>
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

      {/* CONTACT */}

      <section className="contact-section section-padding" id="contact">
        <div data-reveal>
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
        </div>
      </section>
    </main>
  );
}
