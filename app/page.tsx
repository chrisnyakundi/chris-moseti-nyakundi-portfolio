
"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect } from "react";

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
    tags: [
      "Customer Support",
      "Client Communication",
      "Problem Solving",
    ],
  },
  {
    number: "06",
    title: "Project & Operations Support",
    description:
      "Contributing to project coordination, operational processes, documentation, troubleshooting and continuous improvement.",
    tags: [
      "Documentation",
      "Coordination",
      "Process Improvement",
    ],
  },
];

const featuredProjects = [
  {
    number: "01",
    title: "Bank Analysis",
    category: "BANKING & FINANCIAL ANALYTICS",
    description:
      "Exploring banking data to uncover performance trends, customer insights and actionable business intelligence.",
    image: "/images/projects/Bank-Analysis.webp",
    folder: "07_Bank",
    tools: ["Power BI", "Excel", "Tableau"],
  },
  {
    number: "02",
    title: "Blinkit Sales Dashboard",
    category: "RETAIL & SALES ANALYTICS",
    description:
      "Analysing retail sales performance, product trends and outlet level insights through interactive dashboards.",
    image: "/images/projects/Blinkit-Sales-Dashboard.png",
    folder: "05_Blinkit-Sales-Dashboard",
    tools: ["Power BI", "Excel", "Tableau"],
  },
  {
    number: "03",
    title: "BMW Sales Analytics",
    category: "AUTOMOTIVE DATA ANALYTICS",
    description:
      "Turning automotive sales data into meaningful insights on performance, trends and business opportunities.",
    image: "/images/projects/BMW-Sales-Analytics.png",
    folder: "13_BMW-Sales-Analytics",
    tools: ["Power BI", "Excel", "Tableau"],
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
        rootMargin: "0px 0px -35px 0px",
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

          {/* CLEAN CIRCULAR PROFILE IMAGE */}

          <div className="hero-visual">
            <div className="profile-placeholder">
              <Image
                src="/images/projects/chris-profile.jpeg"
                alt="Chris Moseti Nyakundi"
                width={600}
                height={600}
                className="profile-photo"
                priority
              />
            </div>
          </div>
        </div>

        <div className="hero-bottom">
          <span>DATA & ANALYTICS</span>
          <span>SOFTWARE DEVELOPMENT</span>
          <span>BUSINESS SOLUTIONS</span>
          <span>CUSTOMER EXPERIENCE</span>
        </div>
      </section>

      {/* SECTION 1: PROFESSIONAL PROFILE */}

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

      {/* SECTION 2: AREAS OF EXPERTISE */}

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
          A multidisciplinary combination of analytical, technical
          and business capabilities, bringing together data,
          technology and practical problem solving.
        </p>

        <div className="expertise-grid">
          {expertise.map((item, index) => (
            <article
              className="expertise-card"
              key={item.number}
              data-reveal
              style={{
                transitionDelay: `${index * 140}ms`,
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

      {/* SECTION 3: SELECTED PORTFOLIO WORK */}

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
                transitionDelay: `${index * 160}ms`,
              }}
            >
              <div className="project-preview">
                <Image
                  src={project.image}
                  alt={`${project.title} dashboard preview`}
                  width={1200}
                  height={750}
                  className="project-image"
                  priority={index === 0}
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
                  <span>{project.tools.join(" · ")}</span>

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

      {/* SECTION 4: PROFESSIONAL EXPERIENCE */}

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

      {/* SECTION 5: CONTACT */}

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
