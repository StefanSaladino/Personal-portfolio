import type { Metadata } from "next";
import SiteHeader from "../SiteHeader";

const resumePath = "/Stefan_Saladino_Resume_2026.pdf";

export const metadata: Metadata = {
  title: "Résumé",
  description: "View or download Stefan Saladino's full-stack software development, creative web engineering and digital marketing résumé.",
  alternates: { canonical: "/resume" },
};

export default function ResumePage() {
  return (
    <>
      <a className="skip-link" href="#resume-document">
        Skip to résumé
      </a>
      <SiteHeader />
      <main className="resume-page" id="resume-document" tabIndex={-1}>
        <section className="resume-intro">
          <p className="section-index">Résumé / December 2026</p>
          <div className="resume-heading">
            <h1>
              Stefan Saladino<span>.</span>
            </h1>
          </div>
          <div className="resume-summary">
            <p>Full-stack developer and founder of Boomer Automation, based in Maple, Ontario. My work combines application architecture, creative web engineering, interactive graphics, digital marketing and production delivery.</p>
            <p>Includes Boomer OS, a private employee operations platform, published Top Set, real-time collaboration, browser game development, WebGL and ongoing Blender/Python prototyping.</p>
            <p>Experience with Google Ads, YouTube Ads, Meta Ads, LinkedIn Ads, Google Analytics 4, Google Tag Manager and conversion tracking.</p>
            <div className="resume-actions">
              <a className="button button-primary" href={resumePath} target="_blank" rel="noreferrer">
                Open PDF 
              </a>
              <a
                className="button button-secondary"
                href={resumePath}
                download="Stefan_Saladino_Resume_2026.pdf"
              >
                Download PDF
              </a>
            </div>
          </div>
        </section>
      </main>
      <footer>
        <span>© 2026 Stefan Saladino</span>
        <span>Full-stack developer · Ontario</span>
        <a href="/#contact">
          Get in touch 
        </a>
      </footer>
    </>
  );
}
