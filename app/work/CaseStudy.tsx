/* eslint-disable @next/next/no-html-link-for-pages */
"use client";

import { usePortfolioAnalytics } from "../Analytics";
import SiteHeader from "../SiteHeader";
import { CaseSection, ChapterHeading, CaseMedia, CaseNarrative } from "./CaseStudyPrimitives";
import styles from "./CaseStudy.module.css";
import "../case-navigation.css";
import CrmHeroArtwork from "./CrmHeroArtwork";
import CrmHeroSequence from "./CrmHeroSequence";
import CrmTenancyChapter from "./CrmTenancyChapter";
import CrmAuthorityChapter from "./CrmAuthorityChapter";
import CrmIntelligenceChapter from "./CrmIntelligenceChapter";
import CrmEngineeringChapter from "./CrmEngineeringChapter";
import CrmClosing from "./CrmClosing";
import DerbyExperience from "./DerbyExperience";
import CollabHero from "./CollabHero";
import CollabProductChapter from "./CollabProductChapter";
import CollabSyncChapter from "./CollabSyncChapter";
import CollabPrivacyChapter from "./CollabPrivacyChapter";
import CollabArchitectureChapter from "./CollabArchitectureChapter";
import CollabEngineeringChapter from "./CollabEngineeringChapter";
import CollabClosing from "./CollabClosing";
import TopSetHero from "./TopSetHero";
import TopSetWorkoutChapter from "./TopSetWorkoutChapter";
import TopSetProgressChapter from "./TopSetProgressChapter";
import TopSetCompetitionChapter from "./TopSetCompetitionChapter";
import TopSetRecoveryChapter from "./TopSetRecoveryChapter";
import TopSetArchitectureChapter from "./TopSetArchitectureChapter";
import TopSetEngineeringChapter from "./TopSetEngineeringChapter";
import TopSetClosing from "./TopSetClosing";

type CaseStudyData = {
  index: string;
  theme: "crm" | "hrd" | "collab" | "topset" | "os";
  kicker: string;
  title: string;
  accent: string;
  thesis: string;
  intro: string;
  imageSrc?: string;
  imageAlt?: string;
  imageCaption?: string;
  imageOrientation?: "landscape" | "portrait";
  role: string;
  scope: string;
  stack: string[];
  systemTitle: string;
  challengeTitle: string;
  approachTitle: string;
  outcomeTitle: string;
  challenge: string;
  approach: string;
  outcome: string;
  decisions?: { title: string; body: string }[];
  nodes: string[];
  principles: { value: string; label: string }[];
  nextHref: string;
  nextLabel: string;
};

export default function CaseStudy({ data }: { data: CaseStudyData }) {
  usePortfolioAnalytics();
  const nextHref = data.nextHref.startsWith("/work/") ? data.nextHref.replace(/\/+$/, "") + "/" : data.nextHref;
  const chapters = [
    { id: "overview", label: "Overview" },
    ...(data.imageSrc ? [{ id: "interface", label: "Product" }] : []),
    ...(data.theme === "collab" ? [{ id: "synchronization", label: "Synchronization" }] : []),
    ...(data.theme === "collab" ? [{ id: "privacy", label: "Privacy" }] : []),
    ...(data.theme === "topset" ? [{ id: "progression", label: "Progression" }, { id: "competition", label: "Competition" }, { id: "recovery", label: "Recovery" }] : []),
    { id: "architecture", label: "Architecture" },
    ...(data.theme === "crm" ? [{ id: "authorization", label: "Authorization" }] : []),
    ...(data.theme === "crm" ? [{ id: "website-intelligence", label: "Website intelligence" }] : []),
    { id: "engineering", label: "Engineering" },
    { id: "project-notes", label: "Project notes" },
  ];
  const hero = data.theme === "topset" ? <TopSetHero data={data} /> : (
      <CaseSection className={data.theme === "crm" ? `case-hero ${styles.crmHero}` : "case-hero"} labelledBy="case-title">
        <p className="section-index">Case study</p>
        <div className="case-title">
          <p>{data.kicker}</p>
          <h1 id="case-title">
            <span className="case-title-line case-title-base">{data.title}</span>{" "}
            <span className="case-title-line case-title-accent">{data.accent}</span>
          </h1>
        </div>
        <p className="case-thesis">{data.thesis}</p>
        {data.theme === "crm" && <CrmHeroArtwork />}
      </CaseSection>
  );
  return (
    <>
    <a className="skip-link" href={data.theme === "hrd" ? "#interface" : "#overview"}>{data.theme === "hrd" ? "Skip to the experience" : "Skip to case study"}</a>
    <SiteHeader />
    <main id="case-content" className={`case-study case-${data.theme} ${styles.foundation}`} data-case-foundation="r04-01" data-case-theme={data.theme}>
      {data.theme === "hrd" ? <DerbyExperience data={data} nextHref={nextHref} /> : <>
      <div className="case-masthead">
        <a className="case-back" href="/#software">All software projects</a>
        <span className="case-edition">Software case study</span>
      </div>

      {data.theme === "crm" ? <CrmHeroSequence>{hero}</CrmHeroSequence> : data.theme === "collab" ? <CollabHero data={data} /> : hero}

      <nav className="case-chapters" aria-label="Case study chapters">
        <ol>{chapters.map(chapter => <li key={chapter.id}><a href={`#${chapter.id}`}>{chapter.label}</a></li>)}</ol>
      </nav>

      <CaseSection id="overview" className="case-brief" labelledBy="overview-heading">
        <ChapterHeading id="overview-heading" label="Project overview" title="The product." />
        <p className="case-intro">{data.intro}</p>
        <dl className="case-meta">
          <div><dt>Role</dt><dd>{data.role}</dd></div>
          <div><dt>Scope</dt><dd>{data.scope}</dd></div>
          <div><dt>Stack</dt><dd><ul>{data.stack.map(item => <li key={item}>{item}</li>)}</ul></dd></div>
        </dl>
      </CaseSection>

      {data.imageSrc && (data.theme === "collab" ? <CollabProductChapter src={data.imageSrc} /> : data.theme === "topset" ? <TopSetWorkoutChapter /> : <CaseMedia src={data.imageSrc} alt={data.imageAlt ?? "Project interface"} caption={data.imageCaption} orientation={data.imageOrientation ?? "landscape"} />)}

      {data.theme === "topset" && <TopSetProgressChapter />}
      {data.theme === "topset" && <TopSetCompetitionChapter />}
      {data.theme === "topset" && <TopSetRecoveryChapter />}

      {data.theme === "collab" && <CollabSyncChapter src={data.imageSrc} />}
      {data.theme === "collab" && <CollabPrivacyChapter src={data.imageSrc} />}

      {data.theme === "crm" ? <CrmTenancyChapter /> : data.theme === "collab" ? <CollabArchitectureChapter /> : data.theme === "topset" ? <TopSetArchitectureChapter /> : (
      <CaseSection id="architecture" className="case-system" labelledBy="architecture-heading">
        <ChapterHeading id="architecture-heading" label="System architecture" title={data.systemTitle} />
        <ol className="system-flow" aria-label="System components">
          {data.nodes.map(node => <li className="system-node" key={node}><span className="node-light" aria-hidden="true" /><strong>{node}</strong></li>)}
        </ol>
      </CaseSection>
      )}

      {data.theme === "crm" && <CrmAuthorityChapter />}

      {data.theme === "crm" && <CrmIntelligenceChapter />}

      {data.theme === "crm" ? <CrmEngineeringChapter data={data} /> : data.theme === "collab" ? <CollabEngineeringChapter /> : data.theme === "topset" ? <TopSetEngineeringChapter /> : (
      <CaseSection id="engineering" className="case-story" labelledBy="engineering-heading">
        <ChapterHeading id="engineering-heading" label="Engineering narrative" title="Decisions behind the build." />
        <CaseNarrative label="The challenge" title={data.challengeTitle}>{data.challenge}</CaseNarrative>
        <CaseNarrative label="What I did" title={data.approachTitle}>{data.approach}</CaseNarrative>
        {data.decisions?.map(decision => <CaseNarrative key={decision.title} label="Design decision" title={decision.title}>{decision.body}</CaseNarrative>)}
        <CaseNarrative label="Where it stands" title={data.outcomeTitle}>{data.outcome}</CaseNarrative>
      </CaseSection>
      )}

      {data.theme === "collab" ? <CollabClosing href={nextHref} label={data.nextLabel} /> : data.theme === "topset" ? <TopSetClosing href={nextHref} label={data.nextLabel} /> : <>
      <CaseSection id="project-notes" className={data.theme === "crm" ? `case-takeaway ${styles.crmNotes}` : "case-takeaway"} labelledBy="notes-heading">
        <h2 className="section-index" id="notes-heading">What matters in this build</h2>
        <p>{data.principles.map((principle, index) => (
          <span key={principle.label}><strong>{principle.value}</strong> {principle.label}{index < data.principles.length - 1 ? " · " : "."}</span>
        ))}</p>
      </CaseSection>

      {data.theme === "crm" ? <CrmClosing href={nextHref} label={data.nextLabel} /> : (
      <CaseSection className="case-next" labelledBy="next-heading">
        <h2 className="section-index" id="next-heading">{data.nextHref.startsWith("/work/") ? "Next case study" : "Case study index"}</h2>
        <a href={nextHref} data-analytics-event="case_study_open" data-analytics-label={data.nextLabel}>{data.nextLabel}</a>
      </CaseSection>
      )}
      </>}

      </>}

      <footer>
        <span>© 2026 Stefan Saladino</span>
        <span>Full-stack developer · Ontario</span>
        <a href="/#contact">Get in touch</a>
      </footer>
    </main>
    </>
  );
}

export type { CaseStudyData };
