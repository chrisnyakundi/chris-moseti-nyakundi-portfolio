
import Link from "next/link";

const expertiseAreas = [
  {
    number: "01",
    category: "DATA & ANALYTICS",
    title: "Business Intelligence & Data Analytics",
    description:
      "Transforming complex datasets into decision ready insights through advanced analytics, interactive dashboards, automated reporting and data visualization.",
    capabilities: [
      "Business intelligence and interactive dashboard development",
      "Data cleaning, transformation and validation",
      "Excellent in ETL and ELT Concepts ",
      "SQL based querying and analytical data extraction",
      "Advanced Excel, Power Query and Pivot Tables",
      "DAX calculations, KPI monitoring and performance reporting",
      "Exploratory, descriptive and statistical data analysis",
      "AI assisted analytical insights and reporting",
    ],
    tools: [
      "Power BI",
      "DAX",
      "Tableau",
      "Looker Studio",
      "Advanced Excel",
      "SQL",
      "SPSS",
    ],
  },
  {
    number: "02",
    category: "ARTIFICIAL INTELLIGENCE",
    title: "AI, Agentic Workflows & Analytics Automation",
    description:
      "Applying artificial intelligence, intelligent agents and automated workflows to improve analytical processes, accelerate research and transform how organizations work with data.",
    capabilities: [
      "AI agent workflows and task specific automation",
      "Natural Language to SQL and database querying",
      "AI assisted data extraction and information processing",
      "Automated data quality checks and anomaly detection",
      "Prompt engineering for analytics and business intelligence",
      "Automated research, text classification and data reconciliation",
      "AI generated analytical summaries and narrative reporting",
      "Human in the loop validation and data governance",
    ],
    tools: [
      "AI Copilots",
      "LLM APIs",
      "Prompt Engineering",
      "AI Agents",
      "Workflow Automation",
      "Python",
      "SQL",
    ],
  },
  {
    number: "03",
    category: "SOFTWARE & TECHNOLOGY",
    title: "Software Development",
    description:
      "Developing and supporting practical software solutions, with experience connecting frontend interfaces to backend services, APIs and databases.",
    capabilities: [
      "Web application development",
      "Frontend development and interface design",
      "API integration and testing",
      "Database connectivity and data retrieval",
      "Application troubleshooting and quality assurance",
      "AI assisted programming and development workflows",
    ],
    tools: [
      "Angular",
      "NextJS",
      "PHP",
      "Python",
      "Java",
      "SQL Server",
      "Git",
    ],
  },
  {
    number: "04",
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
    tools: [
      "Technical Research",
      "Documentation",
      "Problem Solving",
    ],
  },
  {
    number: "05",
    category: "PROJECT DELIVERY",
    title: "Qualitative & Quantitative Project Support & Research",
    description:
      "Supporting projects through structured research, information management, analysis, documentation and coordinated delivery.",
    capabilities: [
      "Research design and information gathering",
      "Survey and interview data preparation",
      "Data interpretation and reporting",
      "Project documentation and coordination",
      "Quality checks and deliverable preparation",
      "AI assisted research and information classification",
    ],
    tools: [
      "Microsoft Excel",
      "Microsoft Forms",
      "IBM SPSS",
      "Atlas.ti",
      "SharePoint",
    ],
  },
  {
    number: "06",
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
    tools: [
      "Customer Support",
      "Communication",
      "Service Delivery",
    ],
  },
  {
    number: "07",
    category: "BUSINESS OPERATIONS",
    title: "Operations & Process Improvement",
    description:
      "Supporting efficient business operations through organized workflows, operational coordination, information management and continuous improvement.",
    capabilities: [
      "Operational coordination",
      "Process monitoring and improvement",
      "Information and records management",
      "Resource and task coordination",
      "Operational problem solving",
      "Punctuality and keen to details",
      "Reporting and workflow automation",

    ],
    tools: [
      "Microsoft Office",
      "Primavera",
      "Project Libre",
      "Reporting",
      "Process Analysis",
      "SAP",
      "ERP Systems",
      "CRM Systems(Microsoft Dynamics 365 Sales, Zoho CRM, Salesforce, Hubspot)",
    ],
  },


  {
    number: "08",
    category: "DATABASE MANAGEMENT & TECHNOLOGY",
    title: "Database Design, Management & Administration",
    description:
      "Working with relational and cloud based database systems to structure, manage, query, integrate and maintain data for business applications, analytics and information management.",
    capabilities: [
      "Database design, development and management",
      "Relational database modelling and normalization",
      "SQL querying, joins, views and stored procedures",
      "Database creation, configuration and maintenance",
      "Data integration and application database connectivity",
      "Data extraction, migration and transformation",
      "Database security, access management and data integrity",
      "Cloud database technologies and managed database services",
      "Database troubleshooting and performance optimization",
    ],
    tools: [
      "Microsoft Access",
      "Microsoft SQL Server",
      "Firebase",
      "AWS Cloud Database Services",
      "SQL",
      "Database Management",
    ],
  },
];

const technicalStack = [
  {
    number: "01",
    title: "BI & Data Visualization",
    description:
      "Building analytical solutions, interactive dashboards and reporting systems.",
    skills: [
      "Power BI",
      "DAX",
      "Power Query",
      "Power BI Copilot",
      "Tableau",
      "Tableau Calculated Fields",
      "Tableau Explain Data",
      "Tableau Pulse",
      "Looker",
      "Looker Studio",
      "Advanced Excel",
      "Excel Power Query",
      "Excel Copilot",
    ],
  },
  {
    number: "02",
    title: "Programming & Databases",
    description:
      "Working with programming languages, structured data and analytical libraries.",
    skills: [
      "SQL",
      "CTEs",
      "Window Functions",
      "Query Optimization",
      "Python",
      "Pandas",
      "NumPy",
      "Scikit learn",
      "R",
      "Tidyverse",
      "Dplyr",
      "Ggplot2",
      "SQL Server",
      "LLM APIs",
    ],
  },
  {
    number: "03",
    title: "AI & Intelligent Automation",
    description:
      "Applying AI capabilities to analytical workflows, research and business processes.",
    skills: [
      "AI Agent Workflows",
      "Tool Calling",
      "Natural Language to SQL",
      "Prompt Engineering",
      "AI Copilots",
      "Automated Data Extraction",
      "Anomaly Detection",
      "Automated Quality Checks",
      "Workflow Automation",
      "Human in the Loop Validation",
      "Data Governance",
      "Narrative Reporting",
    ],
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

      {/* HERO SECTION */}

      <section className="page-hero expertise-hero">
        <div className="page-hero-inner">
          <p className="eyebrow">EXPERTISE & SERVICES</p>

          <h1>
            Combining data, artificial intelligence,
            technology and business
            <span> to create value.</span>
          </h1>

          <p className="page-hero-description">
            My professional capabilities span business intelligence,
            AI augmented analytics, intelligent automation, software
            development, technical consulting, research, project
            support and customer experience. I combine analytical
            thinking with practical technology skills to address
            business challenges and deliver meaningful solutions.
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

      {/* PROFESSIONAL OVERVIEW */}

      <section className="section-padding expertise-overview">
        <div className="expertise-overview-grid">
          <div>
            <p className="eyebrow">MY PROFESSIONAL CAPABILITIES</p>

            <h2 className="expertise-overview-title">
              Data, AI and technology for today's
              <span> evolving business environment.</span>
            </h2>
          </div>

          <div className="expertise-overview-copy">
            <p>
              I bring together business intelligence, programming,
              artificial intelligence and business awareness to
              support different organizational needs.
            </p>

            <p>
              My approach combines data driven decision making,
              AI assisted analytical workflows, software solutions
              and practical business understanding. I focus on
              transforming information into useful insights while
              maintaining accuracy, validation and responsible
              data handling.
            </p>
          </div>
        </div>
      </section>

      {/* AREAS OF EXPERTISE */}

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
            <article
              className="expertise-service-card"
              key={area.number}
            >
              <div className="expertise-card-top">
                <span className="card-number">{area.number}</span>
                <span className="expertise-category">
                  {area.category}
                </span>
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

      {/* TECHNICAL SKILLS AND AI STACK */}

      <section className="section-padding expertise-stack">
        <div className="section-heading">
          <p className="eyebrow">TECHNICAL SKILLS & AI STACK</p>

          <h2>
            The technologies behind
            <span> my analytical work.</span>
          </h2>

          <p className="section-intro">
            A combination of analytical platforms, programming
            languages, database technologies and AI capabilities
            used to support data driven business solutions.
          </p>
        </div>

        <div className="expertise-stack-grid">
          {technicalStack.map((stack) => (
            <article className="expertise-stack-card" key={stack.number}>
              <div className="expertise-stack-top">
                <span>{stack.number}</span>
                <span className="expertise-stack-indicator">
                  TECHNICAL CAPABILITIES
                </span>
              </div>

              <h3>{stack.title}</h3>

              <p>{stack.description}</p>

              <div className="expertise-stack-skills">
                {stack.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* APPROACH */}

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
            <article
              className="expertise-approach-card"
              key={step.number}
            >
              <span>{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* CLOSING SECTION */}

      <section className="section-padding expertise-closing">
        <p className="eyebrow">LET'S WORK TOGETHER</p>

        <h2>
          Have a project, business challenge or
          <span> professional opportunity?</span>
        </h2>

        <p>
          I am open to opportunities where I can apply my data,
          AI, technical and business skills to support meaningful
          work and deliver practical results.
        </p>

        <Link href="/contact" className="button button-primary">
          Get in touch <span aria-hidden="true">↗</span>
        </Link>
      </section>

    </main>
  );
}
