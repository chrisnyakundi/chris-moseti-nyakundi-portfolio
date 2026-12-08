
"use client";

import Link from "next/link";
import { useEffect } from "react";

const professionalAreas = [
  {
    number: "01",
    title: "Data Analytics & Business Intelligence",
    description:
      "Transforming complex datasets into meaningful insights through analysis, reporting, interactive dashboards and visual storytelling.",
    tools: "Power BI · Tableau · Excel · SQL · Python · R · SPSS",
  },
  {
    number: "02",
    title: "Software Development",
    description:
      "Developing and supporting database driven applications, integrating frontend interfaces with backend services and APIs.",
    tools: "Angular · PHP · Python · Java · SQL Server · REST APIs",
  },
  {
    number: "03",
    title: "Research & Statistical Analytics",
    description:
      "Applying quantitative and qualitative research methods, statistical analysis and evidence based reporting to solve complex problems.",
    tools: "SPSS · SAS · Stata · ATLAS.ti · Python · R",
  },
  {
    number: "04",
    title: "Technical Consulting & Business Solutions",
    description:
      "Understanding business requirements, researching solutions, coordinating projects and delivering practical technology improvements.",
    tools: "Technical Consulting · CRM · ERP · Documentation · Quality Assurance",
  },
];

const achievements = [
  {
    number: "01",
    value: "30+",
    label: "Freelance projects delivered",
  },
  {
    number: "02",
    value: "25+",
    label: "Interactive BI dashboards developed",
  },
  {
    number: "03",
    value: "5M+",
    label: "Records analysed",
  },
  {
    number: "04",
    value: "3+",
    label: "Years of project based experience",
  },
];

const careerHighlights = [
  {
    period: "September 2023 to Present",
    role: "Freelance BI Analyst, Project Analyst & Technical Consultant",
    organisation: "Independent Contractor | Remote Engagements",
    description:
      "Delivering business intelligence, data analytics, statistical research, software development and technical consulting solutions for clients.",
  },
  {
    period: "May 2023 to August 2023",
    role: "Software Developer",
    organisation: "Izone Limited",
    description:
      "Developed Angular application features, supported backend API integrations, worked with SQL Server and participated in application testing.",
  },
  {
    period: "January 2020 to August 2020",
    role: "Associate Manager, IT & Operations",
    organisation: "Kawifi Internet Café and Innovation Hub",
    description:
      "Coordinated daily IT operations, supported ICT activities, maintained digital resources and assisted customers.",
  },
];

const strengths = [
  "Analytical reasoning and evidence based decision making",
  "Technical documentation and professional communication",
  "Independent project delivery and remote collaboration",
  "Problem solving, accuracy and attention to detail",
  "Research, reporting and stakeholder engagement",
  "Continuous learning and adaptability",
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

      <section className="page-hero about-hero">
        <div className="page-hero-inner">

          <p className="eyebrow" data-about-reveal>
            ABOUT ME
          </p>

          <h1 data-about-reveal>
            Technology, insight and{" "}
            <span>business impact.</span>
          </h1>

          <p className="page-hero-description" data-about-reveal>
            I am a Computer Science graduate and multidisciplinary
            technology professional combining business intelligence,
            data analytics, software development and technical consulting
            to turn complex challenges into practical solutions.
          </p>

          <div className="about-hero-highlights" data-about-reveal>
            <span>Data Driven Thinking</span>
            <span>Technology Solutions</span>
            <span>Business Impact</span>
          </div>

          <div className="page-hero-links" data-about-reveal>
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
              A multidisciplinary professional with a passion for{" "}
              <span>practical solutions.</span>
            </h2>

            <p className="about-profile-tagline">
              Connecting data, technology and business to create value.
            </p>
          </div>

          <div className="about-intro-copy" data-about-reveal>

            <p>
              I am a <strong>Computer Science graduate</strong> and
              freelance analytics professional with more than{" "}
              <strong className="about-highlight">three years of
              project based experience</strong> across business
              intelligence, data analytics, statistical research and
              software development. I enjoy working at the intersection
              of data, technology and business, translating complex
              requirements into clear and practical outcomes.
            </p>

            <p>
              Since September 2023, I have completed more than{" "}
              <strong className="about-highlight">30 freelance and
              contractual projects</strong> for remote clients. My work
              includes developing over{" "}
              <strong className="about-highlight">25 interactive
              dashboards</strong> using Power BI, Tableau, Grafana and
              other reporting platforms. I have also analysed datasets
              containing more than{" "}
              <strong className="about-highlight">five million
              records</strong>, using SQL, Python, R and advanced Excel
              to extract, clean, validate and interpret information.
            </p>

            <p>
              My experience extends beyond analytics. I have undertaken
              statistical modelling, research, survey analysis,
              technical documentation, AI output evaluation and
              database driven software development. At{" "}
              <strong>Izone Limited</strong>, I contributed to Angular
              applications, integrated frontend features with backend
              APIs and SQL Server, and supported testing and
              troubleshooting. Earlier, at{" "}
              <strong>Kawifi Internet Café and Innovation Hub</strong>,
              I supported IT operations, technology resources and
              customer service.
            </p>

            <p>
              I bring technical capabilities across{" "}
              <strong className="about-highlight">
                Power BI, Tableau, Excel, SQL, Python, R, SPSS, SAS,
                Stata, Angular and PHP
              </strong>, alongside familiarity with CRM reporting,
              ERP data concepts and e commerce platforms. I also value
              communication, collaboration, confidentiality and
              dependable project delivery.
            </p>

            <p>
              I hold a{" "}
              <strong className="about-highlight">
                Bachelor of Science in Computer Science
              </strong>{" "}
              from The Catholic University of Eastern Africa. I am
              interested in opportunities where analytical thinking,
              technical versatility and a commitment to quality can
              help organisations solve problems, improve processes
              and create measurable value.
            </p>

          </div>
        </div>
      </section>

      {/* CAREER ACHIEVEMENTS */}

      <section className="section-padding about-achievements">

        <div className="section-heading" data-about-reveal>
          <p className="eyebrow">CAREER HIGHLIGHTS</p>

          <h2>
            Experience supported by{" "}
            <span>measurable achievements.</span>
          </h2>

          <p className="section-intro">
            A snapshot of my project experience, analytical
            contributions and professional development.
          </p>
        </div>

        <div className="about-achievement-grid">

          {achievements.map((item, index) => (
            <article
              className="about-achievement-card"
              key={item.number}
              data-about-reveal
              style={{
                transitionDelay: `${index * 120}ms`,
              }}
            >
              <span className="about-achievement-number">
                {item.number}
              </span>

              <h3>{item.value}</h3>

              <p>{item.label}</p>
            </article>
          ))}

        </div>
      </section>

      {/* WHAT I BRING */}

      <section className="section-padding about-areas">

        <div className="section-heading" data-about-reveal>
          <p className="eyebrow">WHAT I BRING</p>

          <h2>
            Connecting different disciplines to{" "}
            <span>create value.</span>
          </h2>

          <p className="section-intro">
            My capabilities extend beyond a single technical discipline,
            allowing me to contribute across analytical, technical,
            research and business environments.
          </p>
        </div>

        <div className="about-area-grid">

          {professionalAreas.map((area, index) => (
            <article
              className="about-area-card about-glow-card"
              key={area.number}
              data-about-reveal
              style={{
                transitionDelay: `${index * 130}ms`,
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

      {/* PROFESSIONAL STRENGTHS */}

      <section className="section-padding about-strengths">

        <div className="about-strengths-grid">

          <div data-about-reveal>
            <p className="eyebrow">PROFESSIONAL STRENGTHS</p>

            <h2>
              More than technical skills.{" "}
              <span>A commitment to quality.</span>
            </h2>

            <p>
              I believe successful project delivery requires more
              than technical knowledge. It also depends on
              communication, accountability, adaptability and
              understanding the people and objectives behind
              every assignment.
            </p>
          </div>

          <div className="about-strength-list" data-about-reveal>

            {strengths.map((strength, index) => (
              <div className="about-strength-item" key={strength}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{strength}</p>
              </div>
            ))}

          </div>

        </div>
      </section>

      {/* PROFESSIONAL JOURNEY */}

      <section className="section-padding about-journey">

        <div className="section-heading" data-about-reveal>
          <p className="eyebrow">MY PROFESSIONAL JOURNEY</p>

          <h2>
            Experience shaped by{" "}
            <span>learning and delivery.</span>
          </h2>

          <p className="section-intro">
            Each professional engagement has contributed to my
            understanding of technology, business operations,
            customer needs and effective project delivery.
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

                <span className="about-timeline-number">
                  EXPERIENCE 0{index + 1}
                </span>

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

        <div className="about-education-panel" data-about-reveal>

          <div>
            <p className="eyebrow">EDUCATION</p>

            <h2>
              A foundation in{" "}
              <span>Computer Science.</span>
            </h2>

            <p className="about-education-intro">
              Building the academic and technical foundation
              for continuous professional development.
            </p>
          </div>

          <div className="about-education-details">

            <span className="about-education-label">
              UNDERGRADUATE DEGREE
            </span>

            <h3>Bachelor of Science in Computer Science</h3>

            <p>The Catholic University of Eastern Africa</p>

            <span>August 2020 to September 2024</span>

            <Link href="/credentials" className="text-link">
              View education and credentials{" "}
              <span aria-hidden="true">→</span>
            </Link>

          </div>

        </div>
      </section>

      {/* CLOSING SECTION */}

      <section className="section-padding about-closing">

        <div data-about-reveal>

          <p className="eyebrow">LET'S CONNECT</p>

          <h2>
            Interested in working together on something{" "}
            <span>meaningful?</span>
          </h2>

          <p>
            I welcome professional conversations, collaborations
            and opportunities where my experience in data,
            technology and business problem solving can contribute
            to meaningful outcomes.
          </p>

          <Link href="/contact" className="button button-primary">
            Contact me <span aria-hidden="true">↗</span>
          </Link>

        </div>
      </section>

    </main>
  );
}
