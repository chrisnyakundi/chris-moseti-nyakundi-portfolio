import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import ActiveNavigation from "./components/ActiveNavigation";

export const metadata: Metadata = {
  title: "Chris Moseti Nyakundi | Technology & Business Solutions",
  description:
    "Professional portfolio of Chris Moseti Nyakundi, covering business intelligence, data analytics, software development, enterprise systems and customer experience.",
  keywords: [
    "Chris Moseti Nyakundi",
    "Data Analyst",
    "Business Intelligence",
    "Power BI",
    "Tableau",
    "Software Development",
    "Business Solutions",
    "Nairobi Kenya",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <Link href="/" className="brand" aria-label="Chris Nyakundi homepage">
            <span className="brand-mark">CN</span>
            <span className="brand-name">
              CHRIS NYAKUNDI
              <small>TECHNOLOGY & BUSINESS SOLUTIONS</small>
            </span>
          </Link>

       <ActiveNavigation />

          <Link href="/contact" className="header-contact">
            Let’s connect <span aria-hidden="true">↗</span>
          </Link>
        </header>

        {children}

        <footer className="site-footer">
          <div className="footer-main">
            <div>
              <Link href="/" className="footer-brand">
                CHRIS NYAKUNDI<span>.</span>
              </Link>
              <p>
                Connecting data, technology and business to create
                practical solutions.
              </p>
            </div>

            <div className="footer-links">
              <Link href="/about">About</Link>
              <Link href="/projects">Projects</Link>
              <Link href="/expertise">Expertise</Link>
              <Link href="/contact">Contact</Link>
            </div>

            <div className="footer-socials">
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

          <div className="footer-bottom">
            <span>© 2026 Chris Moseti Nyakundi</span>
            <span>Designed with purpose. Built for impact.</span>
          </div>
        </footer>
      </body>
    </html>
  );
}