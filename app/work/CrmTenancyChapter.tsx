"use client";

import { useState } from "react";
import { CaseSection } from "./CaseStudyPrimitives";
import styles from "./CrmTenancyChapter.module.css";

type Organization = "a" | "b";
const organizations = [{id:"a",name:"Organization A"},{id:"b",name:"Organization B"}] as const;

function TenantStack({ id, active }: { id:Organization; active:boolean }) {
  const x=id==="a"?82:442;
  return (
    <g transform={`translate(${x} 190)`} className={styles.tenant} data-selected={active}>
      {/* A visual boundary, not a claim of separate physical databases. */}
      <path className={styles.boundary} d="M-16 32 L100 -10 L298 34 V190 L182 232 L-16 190Z"/>
      {[3,2,1,0].map(i=>(
        <g key={i} transform={`translate(0 ${i*34})`}>
          <path className={styles.plateFace} d="M0 40 L105 2 L282 42 L178 80Z" fill="url(#tenant-glass)"/>
          <path className={styles.plateEdge} d="M0 40 L178 80 L282 42 V55 L178 94 L0 54Z" fill="url(#tenant-edge)"/>
          <path className={styles.plateSeam} d="M0 40 L178 80 L282 42" fill="none"/>
        </g>
      ))}
      <path className={styles.activeLight} d="M16 44 L178 80 L267 48" fill="none"/>
    </g>
  );
}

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
          <svg viewBox="0 0 810 452" className={styles.model} aria-hidden="true" focusable="false">
            <defs>
              <linearGradient id="tenant-glass" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#35383e"/><stop offset="0.65" stopColor="#141619"/><stop offset="1" stopColor="#202124"/></linearGradient>
              <linearGradient id="tenant-edge" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#303137"/><stop offset="1" stopColor="#0c0d0f"/></linearGradient>
              <linearGradient id="tenant-roof" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#424248"/><stop offset="1" stopColor="#121316"/></linearGradient>
            </defs>
            <g className={styles.floor} fill="none" stroke="#37383b" strokeWidth=".7">
              {Array.from({length:8},(_,i)=><path key={i} d={`M${40+i*48} 420 L${390+i*48} 284`}/>)}
              {Array.from({length:4},(_,i)=><path key={i} d={`M${40+i*90} ${420-i*35} L${650+i*38} ${420-i*35}`}/>)}
            </g>
            <g className={styles.platform}>
              <path d="M132 56 L345 4 L678 58 L465 116Z" fill="url(#tenant-roof)" stroke="#8e8374"/>
              <path d="M132 56 L465 116 L678 58 V78 L465 137 L132 77Z" fill="url(#tenant-edge)" stroke="#716352"/>
              <path d="M132 56 L465 116 L678 58" fill="none" stroke="#d4b18a" strokeWidth="1.5"/>
              <path d="M405 119 V155" stroke="#d4b18a" strokeWidth="1.5" fill="none"/>
            </g>
            <g className={styles.routes} fill="none" strokeWidth="2" strokeLinejoin="round">
              <path data-scope-route="a" d="M405 155 H223 V207"/>
              <path data-scope-route="b" d="M405 155 H583 V207"/>
              <circle cx="405" cy="155" r="4" fill="#d4b18a" stroke="none"/>
            </g>
            <path d="M405 182 V440" stroke="#67615a" strokeDasharray="3 8" fill="none"/>
            <TenantStack id="a" active={selected==="a"}/>
            <TenantStack id="b" active={selected==="b"}/>
          </svg>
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
            <p>The highlighted path represents a request scoped to {active.name}. Records belonging to {other.name} remain outside that illustrated scope.</p>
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
