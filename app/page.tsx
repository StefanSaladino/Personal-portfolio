"use client";

import { usePortfolioAnalytics } from "./Analytics";
import SiteHeader from "./SiteHeader";
import Showcase from "./Showcase";
import SoftwareHandoff from "./SoftwareHandoff";
import { Mark } from "./Icons";
import { cases } from "./projects";

const EMAIL_CODEPOINTS = [
  115, 116, 101, 102, 97, 110, 46, 115, 97, 108, 97, 100, 105, 110, 111, 64, 103, 109, 97, 105, 108, 46,
  99, 111, 109,
];

export default function Home() {
  usePortfolioAnalytics();
  const openEmail = () => {
    window.gtag?.("event", "contact_intent", {
      contact_method: "email",
      page_path: window.location.pathname,
    });
    window.location.assign("mailto:" + String.fromCodePoint(...EMAIL_CODEPOINTS));
  };
  return (
    <>
      <a className="skip-link" href="#work">
        Skip to selected work
      </a>
      <SiteHeader />
      <main>
        <Showcase />
        <aside className="template-library" aria-labelledby="template-library-title">
          <div className="library-copy">
            <p className="eyebrow">Boomer Automation · Design library</p>
            <h2 id="template-library-title">Beyond the reel<span>.</span></h2>
            <p>Explore the full collection of website concepts, from visual experiments to complete interactive experiences.</p>
          </div>
          <a className="library-link" href="https://stefansaladino.github.io/website-templates/" target="_blank" rel="noopener noreferrer" data-analytics-event="concept_visit" data-analytics-label="Boomer Automation Template Library">Explore website templates</a>
        </aside>
        <section id="software" className="software editorial-software" aria-labelledby="software-title">
          <SoftwareHandoff />
          <div className="software-studies">
            {cases.map(([name, category, path], i) => (
              <a className={"software-study study-" + path} key={path} href={"/work/" + path + "/"} data-analytics-event="case_study_open" data-analytics-label={name}>
                <div className="study-visual">
                  {i === 0 ? (
                    <div className="architecture-art" aria-hidden="true">
                      <div className="architecture-center">Client workspace</div>
                      <div className="architecture-pair"><span>Organization A</span><span>Organization B</span></div>
                      <div className="architecture-base">Isolated data · shared platform</div>
                      <small>Conceptual architecture / private product</small>
                    </div>
                  ) : (
                    <img src={["", "/projects/home-run-derby-dashboard.png", "/projects/collaborative-pwa-private-blurred.png", "/projects/top-set-active-workout.jpeg"][i]} alt={name + " product interface"} loading="lazy" decoding="async" />
                  )}
                </div>
                <div className="study-copy"><p className="study-category">{category}</p><h3>{name}</h3><p>{[
                  "A private operating system for client relationships, website intelligence and permission-aware workflows.",
                  "A browser game where player progression, gameplay and saved profiles share the same rules.",
                  "A shared mobile space built around real-time updates and carefully defined privacy boundaries.",
                  "A published lifting-first fitness app designed for durable workout logging and fair competition."
                ][i]}</p><span className="study-link">Read case study</span></div>
              </a>
            ))}
          </div>
          <div className="other-clients">
            <p>More client websites</p>
            <a href="https://davidcolavita.com/" target="_blank" rel="noreferrer" data-analytics-event="client_site_visit" data-analytics-label="David Colavita">David Colavita</a>
            <a href="https://mike4wasagabeach.ca/" target="_blank" rel="noreferrer" data-analytics-event="client_site_visit" data-analytics-label="Mike Foley">Mike Foley</a>
          </div>
        </section>
        <section className="about editorial-about" id="about" aria-labelledby="about-title">
          <div className="about-credit">
            <p className="eyebrow">The person behind the work</p>
            <p className="about-name">Stefan Saladino</p>
            <p className="about-location">Maple, Ontario</p>
          </div>
          <div className="bio">
            <h2 id="about-title">I like to see things through<span>.</span></h2>
            <p className="about-intro">I’m a full-stack developer and the founder of <a href="https://boomerautomation.com/" target="_blank" rel="noreferrer" data-analytics-event="client_site_visit" data-analytics-label="Boomer Automation">Boomer Automation</a>.</p>
            <div id="capabilities">
              <p>Before software, I led insulation crews. You learn pretty quickly on a job site that the person who draws up the plan should be around when it’s time to build it.</p>
              <p>That’s how I work today. I design the interface, write the code on both sides of the screen and stay involved after launch. My usual tools are TypeScript, React, Node.js and PostgreSQL.</p>
            </div>
            <a className="action" href="/resume">View résumé</a>
          </div>
        </section>
        <section className="contact" id="contact">
          <div className="end-film" aria-hidden="true" />
          <p className="eyebrow">Get in touch</p>
          <h2>
            What are we<br />building<span>?</span>
          </h2>
          <button className="action" type="button" onClick={openEmail}>
            Email me 
          </button>
          <p className="contact-note">Open to select client projects and software development opportunities.</p>
          <div className="socials">
            <a
              href="https://github.com/StefanSaladino"
              target="_blank"
              rel="noreferrer"
              data-analytics-event="social_profile_visit"
              data-analytics-label="GitHub"
            >
              GitHub 
            </a>
            <a
              href="https://www.linkedin.com/in/stefan-saladino-32101a1a4"
              target="_blank"
              rel="noreferrer"
              data-analytics-event="social_profile_visit"
              data-analytics-label="LinkedIn"
            >
              LinkedIn 
            </a>
          </div>
        </section>
      </main>
      <details className="credits">
        <summary>Project credits</summary>
        <p>
          The filmstrip and silent reel feature my interface work. Photography for Æther by Darina
          Belonogova and Sound On, Calibre by Tony Litvyak, Oltre by Rui Veiga, and Sticazzi by Firas
          Chougari, all via <a href="https://www.pexels.com/license/">Pexels</a>. White Forest Homes
          supplied its project photography.
        </p>
        <p>
          The Sticazzi cup is adapted from{" "}
          <a href="https://unsplash.com/photos/IhxM7w392e0">Kelly Sikkema’s photograph</a>. The pouch
          uses{" "}
          <a href="https://commons.wikimedia.org/wiki/File:Coffeebag(kraft)-250g.jpg">
            Coffeebag(kraft)-250g.jpg by The Coffee
          </a>{" "}
          with the background removed, edges refined and lettering replaced. The adapted pouch is
          available under <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.
        </p>
      </details>
      <footer>
        <a aria-label="Stefan Saladino, home" href="#top">
          <Mark />
        </a>
        <span>© 2026 Stefan Saladino</span>
        <a href="#top">
          Back to top 
        </a>
      </footer>
    </>
  );
}
