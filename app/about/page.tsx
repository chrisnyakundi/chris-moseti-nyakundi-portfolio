
"use client";

import Link from "next/link";
import { useEffect } from "react";

const professionalAreas = [
  {
    number: "01",
    title: "Data Analytics & Business Intelligence",
    description:
      "Transforming data into meaningful insights through analysis, reporting, dashboards and visual storytelling.",
    tools: "Power BI · Tableau · Excel · SPSS · STATA · Looker Studio · SQL",
  },
  {
    number: "02",
    title: "Software Development",
    description:
      "Building and supporting web based applications, connecting user interfaces with databases and backend services.",
    tools: "Angular · PHP · Python · Java · SQL Server",
  },
  {
    number: "03",
    title: "Technical Consulting & Project Support",
    description:
      "Understanding project requirements, researching solutions, preparing deliverables and supporting quality implementation.",
    tools: "Research · Documentation · Quality Assurance",
  },
  {
    number: "04",
    title: "Customer Experience & Operations",
    description:
      "Combining technical understanding, clear communication and practical problem solving to support customers and business operations.",
    tools: "Customer Support · Service Delivery · Operations",
  },
];

const careerHighlights = [
  {
    period: "January 2024 to Present",
    role: "Contractual BI & Data analytics developer | Project Analyst | Technical Consultant ",
    organisation: "Remote and Contractual Engagements",
    description:
      "Delivering analytical, research, reporting and technology focused project assignments for clients.",
  },
  {
    period: "May 2023 to August 2023",
    role: "Software Developer",
    organisation: "Izone Limited",
    description:
      "Developing Angular application functionality, supporting API integrations and working with SQL Server databases.",
  },
  {
    period: "January 2020 to August 2020",
    role: "Associate Manager",
    organisation: "Kawifi Internet Café and Innovation Hub",
    description:
      "Coordinating daily operations, supporting ICT activities, maintaining digital resources and assisting customers.",
  },
];

export default function AboutPage() {
  useEffect(() => {
    const elements = document.querySelectorAll("[data-about-reveal]");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("about-visible");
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
    <main className="about-page">

      {/* HERO SECTION */}

      <section className="page-hero">
        <div className="page-hero-inner">
          <p className="eyebrow" data-about-reveal>
            ABOUT ME
          </p>

          <h1 data-about-reveal>
            Technology, insight and <span>business impact.</span>
          </h1>

          <p
            className="page-hero-description"
            data-about-reveal
          >
            I am Chris Nyakundi, a Computer Science graduate with
            professional experience and enthusiasm across data analytics,
            software development, technical consulting, project support
            and customer experience.
          </p>

          <div
            className="page-hero-links"
            data-about-reveal
          >
            <Link href="/projects" className="button button-primary">
              Explore my work <span aria-hidden="true">↗</span>
            </Link>

            <Link href="/contact" className="button button-secondary">
              Get in touch
            </Link>
          </div>
        </div>
      </section>

      {/* PROFESSIONAL PROFILE */}

      <section className="section-padding about-introduction">
        <div className="about-intro-grid">

          <div data-about-reveal>
            <p className="eyebrow">MY PROFESSIONAL PROFILE</p>

            <h2 className="about-section-title">
              A multidisciplinary professional with a passion for practical
              solutions.
            </h2>
          </div>

          <div
            className="about-intro-copy"
            data-about-reveal
          >
            <p>
              My professional journey brings together technology, data,
              business processes and customer experience. With a Bachelor of
              Science in Computer Science, I have developed practical
              capabilities in analysing information, supporting software
              solutions and helping people use technology effectively.
            </p>

            <p>
              My experience spans freelance technical consulting, software
              development, banking customer service and operational
              coordination. These environments have strengthened my ability
              to understand different business needs, communicate clearly and
              approach challenges with both analytical and practical thinking.
            </p>

            <p>
              I am particularly interested in opportunities where technology
              and business knowledge can work together to improve processes,
              support better decisions and create meaningful outcomes.
            </p>
          </div>

        </div>
      </section>

      {/* WHAT I BRING */}

      <section className="section-padding about-areas">
        <div
          className="section-heading"
          data-about-reveal
        >
          <p className="eyebrow">WHAT I BRING</p>

          <h2>
            Connecting different disciplines to <span>create value.</span>
          </h2>

          <p className="section-intro">
            My capabilities extend beyond a single technical discipline,
            allowing me to contribute across analytical, technical and
            customer facing business environments.
          </p>
        </div>

        <div className="about-area-grid">
          {professionalAreas.map((area, index) => (
            <article
              className="about-area-card about-glow-card"
              key={area.number}
              data-about-reveal
              style={{
                transitionDelay: `${index * 150}ms`,
              }}
            >
              <span className="card-number">
                {area.number}
              </span>

              <h3>{area.title}</h3>

              <p>{area.description}</p>

              <span className="about-area-tools">
                {area.tools}
              </span>
            </article>
          ))}
        </div>
      </section>

      {/* PROFESSIONAL JOURNEY */}

      <section className="section-padding about-journey">
        <div
          className="section-heading"
          data-about-reveal
        >
          <p className="eyebrow">MY PROFESSIONAL JOURNEY</p>

          <h2>
            Experience shaped by <span>learning and delivery.</span>
          </h2>

          <p className="section-intro">
            Each role has contributed to my understanding of technology,
            business operations, customer needs and professional delivery.
          </p>
        </div>

        <div className="about-timeline">
          {careerHighlights.map((item, index) => (
            <article
              className="about-timeline-item"
              key={item.role}
              data-about-reveal
              style={{
                transitionDelay: `${index * 150}ms`,
              }}
            >
              <div className="about-timeline-period">
                {item.period}
              </div>

              <div className="about-timeline-content">
                <h3>{item.role}</h3>

                <p className="about-timeline-company">
                  {item.organisation}
                </p>

                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>

        <div data-about-reveal>
          <Link href="/experience" className="text-link">
            View professional experience <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      {/* EDUCATION */}

      <section className="section-padding about-education">
        <div
          className="about-education-panel"
          data-about-reveal
        >
          <div>
            <p className="eyebrow">EDUCATION</p>

            <h2>
              A foundation in <span>Computer Science.</span>
            </h2>
          </div>

          <div className="about-education-details">
            <h3>Bachelor of Science in Computer Science</h3>

            <p>The Catholic University of Eastern Africa</p>

            <span>August 2020 to September 2024</span>

            <Link href="/credentials" className="text-link">
              Education and credentials <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* CLOSING SECTION */}

      <section className="section-padding about-closing">
        <div data-about-reveal>
          <p className="eyebrow">LET’S CONNECT</p>

          <h2>
            Interested in working together on something{" "}
            <span>meaningful?</span>
          </h2>

          <p>
            I welcome professional conversations, collaborations and
            opportunities that bring together technology, data and business
            problem solving.
          </p>

          <Link href="/contact" className="button button-primary">
            Contact me <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>

    </main>
  );
}
