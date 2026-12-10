/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";
import { CaseSection } from "./CaseStudyPrimitives";
import styles from "./CrmTenancyChapter.module.css";

type Organization = "a" | "b";
const organizations = [{id:"a",name:"Organization A"},{id:"b",name:"Organization B"}] as const;

export default function CrmTenancyChapter() {
  const [selected,setSelected]=useState<Organization>("a");
  const active=organizations.find(org=>org.id===selected)!;
  const other=organizations.find(org=>org.id!==selected)!;
  return (
    <CaseSection id="architecture" className={`case-system ${styles.chapter}`} labelledBy="architecture-heading">
      <div className={styles.heading}>
        <p className="section-index">Architecture / Multi-tenancy</p>
        <h2 id="architecture-heading">Separate organizations.<br/>Shared infrastructure.</h2>
        <p className={styles.lede}>One application for client relationships and website intelligence. Requests and records are scoped by organization, so sharing the platform does not mean sharing every client’s data.</p>
      </div>

      <figure className={styles.exhibit} data-crm-tenancy="r04-05" data-organization={selected}>
        <div className={styles.platformLabel}><span>Shared platform</span><small>Authenticated interface · API · Domain workflows</small></div>
        <div className={styles.cutaway}>
          <div className={styles.photoStage} data-scope-photo={selected} aria-hidden="true">
            <img className={styles.photoBase} src="/software-media/crm/tenancy.webp" width={886} height={442} alt="" loading="lazy" decoding="async"/>
            <img className={styles.photoFocus} src="/software-media/crm/tenancy.webp" width={886} height={442} alt="" loading="lazy" decoding="async"/>
          </div>
        </div>
        <div className={styles.tenantLabels}>
          {organizations.map(org=><div key={org.id} data-selected={selected===org.id}><strong>{org.name}</strong><span>Organization-scoped records</span></div>)}
        </div>
        <div className={styles.demonstration}>
          <div>
            <p className={styles.demoLabel}>Explore the request boundary</p>
            <div role="group" aria-label="Illustrative organization scope" className={styles.controls}>
              {organizations.map(org=><button type="button" key={org.id} aria-pressed={selected===org.id} onClick={()=>setSelected(org.id)}>{org.name}</button>)}
            </div>
          </div>
          <div role="status" aria-live="polite" aria-atomic="true" className={styles.result}>
            <strong>{active.name} · Selected scope</strong>
            <p>The illuminated stack represents a request scoped to {active.name}. Records belonging to {other.name} remain outside that illustrated scope.</p>
          </div>
        </div>
        <figcaption>Conceptual model of logical data isolation. A and B are fictional organizations; the illustration is not a live authorization test or a physical database diagram.</figcaption>
      </figure>

      <div className={styles.explanation}>
        <article><p className="section-index">01 / Shared services</p><h3>One product, not one copy per client.</h3><p>The React interface and Fastify API support the same client and website workflows across organizations.</p></article>
        <article><p className="section-index">02 / Data boundaries</p><h3>Scope belongs in the request.</h3><p>Organization-scoped requests and records establish the separation between clients. Authorization rules determine what an authenticated user can do within the appropriate scope.</p></article>
      </div>
      <p className={styles.continuation}>Next in the architecture: who can act within those boundaries.</p>
    </CaseSection>
  );
}
