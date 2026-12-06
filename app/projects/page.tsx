
import Link from "next/link";
import Image from "next/image";

const demonstrationProjects = [
  {
    number: "01",
    title: "Adventure Works Analysis",
    category: "Business Intelligence",
    description:
      "A business performance analysis exploring sales information, product performance and customer related insights.",
    tools: ["Power BI", "Excel", "Tableau"],
    folder: "01_Adventure-Works-Analysis",
    image: "/images/projects/Adventure-Works-Analysis.png",
  },
  {
    number: "02",
    title: "Hospitality Analysis",
    category: "Hospitality Analytics",
    description:
      "An analytical project examining hospitality data to support performance monitoring and business decision making.",
    tools: ["Power BI", "Excel", "Tableau"],
    folder: "02_Hospitality-Analysis",
    image: "/images/projects/Hospitality-Analysis.png",
  },
  {
    number: "03",
    title: "HR Attrition Analysis",
    category: "Human Resources Analytics",
    description:
      "An exploration of employee attrition information, workforce patterns and human resource performance indicators.",
    tools: ["Power BI", "Excel", "Tableau"],
    folder: "03_HR-Attrition-Analysis",
    image: "/images/projects/HR-Attrition-Analysis.png",
  },
  {
    number: "04",
    title: "Zomato Sales and Rating Analysis",
    category: "Sales & Customer Analytics",
    description:
      "An analysis of restaurant related sales and rating information to explore customer preferences and business performance.",
    tools: ["Power BI", "Excel", "Tableau"],
    folder: "04_Zomato-Sales-Rating-Analysis",
    image: "/images/projects/Zomato-Sales-Rating-Analysis.png",
  },
  {
    number: "05",
    title: "Blinkit Sales Dashboard",
    category: "Sales Analytics",
    description:
      "A sales dashboard demonstration focused on exploring sales performance and key business indicators.",
    tools: ["Power BI", "Excel", "Tableau"],
    folder: "05_Blinkit-Sales-Dashboard",
    image: "/images/projects/Blinkit-Sales-Dashboard.png",
  },
  {
    number: "06",
    title: "IPL Analysis",
    category: "Sports Analytics",
    description:
      "A sports analytics project exploring cricket related information and performance trends.",
    tools: ["Power BI", "Excel", "Tableau"],
    folder: "06_IPL-Analysis",
    image: "/images/projects/IPL-Analysis.JPG",
  },
  {
    number: "07",
    title: "Bank Analysis",
    category: "Financial Services Analytics",
    description:
      "A banking analytics demonstration focused on exploring financial services data and business performance.",
    tools: ["Power BI", "Excel", "Tableau"],
    folder: "07_Bank-Analysis",
   image: "/images/projects/Bank-Analysis.webp",
  },
  {
    number: "08",
    title: "Amravati AQI 2024 Analysis",
    category: "Environmental Analytics",
    description:
      "An environmental data analysis exploring air quality information and patterns during 2024.",
    tools: ["Power BI", "Excel", "Tableau"],
    folder: "08_Amravati-AQI-2024-Analysis",
    image: "/images/projects/Amravati-AQI-2024-Analysis.png",
  },
  {
    number: "09",
    title: "Swiggy Analysis",
    category: "Business & Sales Analytics",
    description:
      "A data analytics demonstration examining food delivery related information and business trends.",
    tools: ["Power BI", "Excel", "Tableau"],
    folder: "09_Swiggy-Analysis",
    image: "/images/projects/swiggy-analysis.JPG",
  },
  {
    number: "10",
    title: "India Sales Dashboard",
    category: "Sales & Performance Analytics",
    description:
      "A sales dashboard demonstration designed to explore business performance through visual reporting.",
    tools: ["Power BI", "Excel", "Tableau"],
    folder: "10_India-Sales-Dashboard",
    image: "/images/projects/India-Sales-Dashboard.png",
  },
  {
    number: "11",
    title: "Practice Dashboards",
    category: "Data Visualization",
    description:
      "A collection of dashboard exercises demonstrating different approaches to data visualization and reporting.",
    tools: ["Power BI", "Excel", "Tableau"],
    folder: "11_Practice-Dashboards",
    image: "/images/projects/Practice-Dashboards.png",
  },
  {
    number: "12",
    title: "Coffee Shop Analytics",
    category: "Retail Analytics",
    description:
      "A retail analytics demonstration exploring coffee shop business information and performance indicators.",
    tools: ["Power BI", "Excel", "Tableau"],
    folder: "12_Coffee-Shop-Analytics",
    image: "/images/projects/coffee-shop-analytics.png",
  },
  {
    number: "13",
    title: "BMW Sales Analytics",
    category: "Automotive Analytics",
    description:
      "An automotive analytics project exploring sales related information and business performance.",
    tools: ["Power BI", "Excel", "Tableau"],
    folder: "13_BMW-Sales-Analytics",
    image: "/images/projects/BMW-Sales-Analytics.png",
  },
  {
    number: "14",
    title: "Ecommerce Analytics",
    category: "Ecommerce Analytics",
    description:
      "An ecommerce analytics demonstration focused on exploring sales information and online business performance.",
    tools: ["Power BI", "Excel", "Tableau"],
    folder: "14_Ecommerce-Analytics",
    image: "/images/projects/Ecommerce-Analytics.png",
  },
];

const professionalCapabilities = [
  "Business intelligence dashboards",
  "Data cleaning and preparation",
  "Data visualization and reporting",
  "Business performance analysis",
  "KPI monitoring and reporting",
  "Analytical research and insights",
];

export default function ProjectsPage() {
  return (
    <main className="projects-page">

      {/* HERO SECTION */}

      <section className="page-hero projects-hero">
        <div className="page-hero-inner">
          <p className="eyebrow">PROJECT PORTFOLIO</p>

          <h1>
            Turning ideas and information into
            <span> practical solutions.</span>
          </h1>

          <p className="page-hero-description">
            Explore selected work demonstrating my experience in
            business intelligence, data analytics, visualization,
            software related projects and business problem solving.
            Each project reflects a practical approach to understanding
            information and communicating insights.
          </p>

          <div className="page-hero-links">
            <a
              href="https://github.com/chrisnyakundi/My-data-analytics-portfolio-Chris-BI-Dashboards-"
              target="_blank"
              rel="noreferrer"
              className="button button-primary"
            >
              Visit my GitHub <span aria-hidden="true">↗</span>
            </a>

            <Link href="/contact" className="button button-secondary">
              Discuss a project
            </Link>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}

      <section className="section-padding projects-introduction">
        <div className="projects-intro-grid">
          <div>
            <p className="eyebrow">MY WORK</p>
            <h2>
              Practical experience supported by
              <span> analytical thinking.</span>
            </h2>
          </div>

          <div>
            <p>
              My project experience covers the process of working
              with information, understanding business questions,
              preparing data and communicating findings through
              clear reports and visualizations.
            </p>

            <p>
              This portfolio brings together professional client
              engagements and selected demonstration projects
              covering different business and industry contexts.
            </p>
          </div>
        </div>
      </section>

      {/* PROFESSIONAL ENGAGEMENTS */}

      <section className="section-padding client-work-section">
        <div className="client-work-panel">

          <div className="client-work-content">
            <p className="eyebrow">PROFESSIONAL ENGAGEMENTS</p>

            <h2>
              Business Intelligence and
              <span> client dashboard solutions.</span>
            </h2>

            <p>
              Through freelance and remote project engagements,
              I have worked on analytical assignments involving
              dashboard development, reporting, data preparation
              and business intelligence solutions.
            </p>

            <p>
              My work has involved translating reporting needs
              into meaningful visualizations that help users
              understand performance and explore information.
            </p>

            <div className="client-work-capabilities">
              {professionalCapabilities.map((capability) => (
                <span key={capability}>{capability}</span>
              ))}
            </div>

            <a
              href="https://github.com/chrisnyakundi/My-data-analytics-portfolio-Chris-BI-Dashboards-"
              target="_blank"
              rel="noreferrer"
              className="text-link"
            >
              Explore my public portfolio <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="client-work-visual">
            <div className="dashboard-window">
              <div className="dashboard-window-header">
                <span></span>
                <span></span>
                <span></span>
                <p>BUSINESS INTELLIGENCE</p>
              </div>

              <div className="dashboard-window-body">
                <div className="dashboard-metric-row">
                  <div className="dashboard-metric">
                    <span>PERFORMANCE</span>
                    <strong>Insights</strong>
                  </div>

                  <div className="dashboard-metric">
                    <span>REPORTING</span>
                    <strong>Analytics</strong>
                  </div>
                </div>

                <div className="dashboard-chart">
                  <div className="dashboard-chart-line"></div>

                  <div className="dashboard-chart-bars">
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>

                <div className="dashboard-bottom-row">
                  <div></div>
                  <div></div>
                  <div></div>
                </div>
              </div>
            </div>

            <div className="dashboard-caption">
              <span>DATA</span>
              <span>INSIGHTS</span>
              <span>DECISIONS</span>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECT GALLERY */}

      <section className="section-padding demonstration-section">

        <div className="section-heading">
          <p className="eyebrow">SELECTED PORTFOLIO PROJECTS</p>

          <h2>
            Exploring data across
            <span> different industries.</span>
          </h2>

          <p className="section-intro">
            These demonstration projects showcase different
            analytical contexts, dashboard concepts and data
            visualization approaches. Select a project to explore
            its files and available materials on GitHub.
          </p>
        </div>

        <div className="projects-count-row">
          <div>
            <strong>14</strong>
            <span>Demonstration projects</span>
          </div>

          <div>
            <strong>Multiple</strong>
            <span>Business and industry contexts</span>
          </div>

          <div>
            <strong>GitHub</strong>
            <span>Project files and resources</span>
          </div>
        </div>

        <div className="demonstration-disclaimer">
          <p>
            Portfolio demonstrations published with permission.
            They are presented separately from professional client
            engagements.
          </p>
        </div>

        <div className="project-card-grid">

          {demonstrationProjects.map((project) => (
            <article
              className="portfolio-project-card"
              key={project.number}
            >

              <div className="portfolio-project-top">
                <span className="portfolio-project-number">
                  {project.number}
                </span>

                <span className="portfolio-project-category">
                  {project.category}
                </span>
              </div>

              {/* PROJECT IMAGE */}

              <div
                className={`portfolio-project-art ${
                  project.image ? "portfolio-project-art-featured" : ""
                }`}
              >
                {project.image ? (
                  <>
                    <Image
                      src={project.image}
                      alt={`${project.title} dashboard preview`}
                      width={1131}
                      height={633}
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="portfolio-project-image"
                    />

                    <span className="project-image-overlay">
                      DASHBOARD PREVIEW
                    </span>
                  </>
                ) : (
                  <>
                    <span className="project-art-label">
                      DATA ANALYTICS
                    </span>

                    <div className="project-art-bars">
                      <span></span>
                      <span></span>
                      <span></span>
                      <span></span>
                      <span></span>
                      <span></span>
                    </div>

                    <div className="project-art-line"></div>
                  </>
                )}
              </div>

              {/* PROJECT DETAILS */}

              <div className="portfolio-project-content">
                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="portfolio-project-tools">
                  {project.tools.map((tool) => (
                    <span key={tool}>{tool}</span>
                  ))}
                </div>

                <a
                  href={`https://github.com/chrisnyakundi/My-data-analytics-portfolio-Chris-BI-Dashboards-/tree/main/${project.folder}`}
                  target="_blank"
                  rel="noreferrer"
                  className="project-view-link"
                >
                  Explore project <span aria-hidden="true">↗</span>
                </a>
              </div>

            </article>
          ))}

        </div>

        <div className="projects-github-link">
          <a
            href="https://github.com/chrisnyakundi/My-data-analytics-portfolio-Chris-BI-Dashboards-"
            target="_blank"
            rel="noreferrer"
            className="button button-primary"
          >
            View all projects on GitHub <span aria-hidden="true">↗</span>
          </a>
        </div>

      </section>

      {/* PROJECT PROCESS */}

      <section className="section-padding projects-process">

        <div className="section-heading">
          <p className="eyebrow">MY PROJECT APPROACH</p>

          <h2>
            Every project begins with
            <span> understanding the problem.</span>
          </h2>
        </div>

        <div className="projects-process-grid">

          <article>
            <span>01</span>
            <h3>Understand</h3>
            <p>
              Identify the business question, objectives and reporting requirements.
            </p>
          </article>

          <article>
            <span>02</span>
            <h3>Prepare</h3>
            <p>
              Review, organize and prepare information for analysis.
            </p>
          </article>

          <article>
            <span>03</span>
            <h3>Analyse</h3>
            <p>
              Explore the information and identify useful patterns and findings.
            </p>
          </article>

          <article>
            <span>04</span>
            <h3>Communicate</h3>
            <p>
              Present findings through reports, dashboards and clear explanations.
            </p>
          </article>

        </div>
      </section>

      {/* CLOSING SECTION */}

      <section className="section-padding projects-closing">

        <p className="eyebrow">HAVE A PROJECT IN MIND?</p>

        <h2>
          Let's turn your next business challenge into
          <span> an opportunity.</span>
        </h2>

        <p>
          I welcome opportunities to contribute to data analytics,
          business intelligence, technology and digital solutions projects.
        </p>

        <Link href="/contact" className="button button-primary">
          Start a conversation <span aria-hidden="true">↗</span>
        </Link>

      </section>

    </main>
  );
}
