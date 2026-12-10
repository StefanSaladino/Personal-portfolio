"use client";

import { useState } from "react";
import { CaseSection } from "./CaseStudyPrimitives";
import styles from "./CrmIntelligenceChapter.module.css";

const stages = [
  { id:"inspect", label:"Inspect", title:"Bring the finding into view.", description:"A website check identifies something that needs investigation. The relevant website and finding provide the context for the next decision.", status:"Finding under review", annotation:"Inspect the website finding" },
  { id:"track", label:"Track", title:"Turn a finding into actionable work.", description:"An issue-tracking workflow gives the finding a place in the associated client's operations, instead of leaving it as an isolated audit observation.", status:"Issue being tracked", annotation:"Connect the finding to client work" },
  { id:"resolve", label:"Resolve", title:"Close the loop.", description:"After the work is addressed, a subsequent check can establish whether the original concern remains. Resolution is the goal, rather than simply accumulating audit findings.", status:"Resolution review", annotation:"Review the outcome" },
] as const;
type StageId=typeof stages[number]["id"];

function AuditSpecimen({stage}:{stage:StageId}) {
  return (
    <div className={styles.specimen} aria-hidden="true">
      <div className={styles.specimenHeader}><span>Website study</span><span>Illustrative specimen</span></div>
      <div className={styles.browser}>
        <div className={styles.browserBar}><i/><i/><i/><span>Example website</span></div>
        <svg className={styles.pageDrawing} viewBox="0 0 640 354" focusable="false">
          <defs>
            <linearGradient id="audit-glass" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#34383d"/><stop offset="1" stopColor="#181b1e"/></linearGradient>
            <linearGradient id="audit-horizon"><stop stopColor="#5b4b39"/><stop offset="1" stopColor="#22272a"/></linearGradient>
          </defs>
          <rect x="0" y="0" width="640" height="354" fill="#15171a"/>
          <path d="M24 35 H616 M24 302 H616" stroke="#44474a"/>
          <rect x="28" y="15" width="44" height="8" rx="2" fill="#c3c0b8"/>
          {[0,1,2].map(i=><rect key={i} x={472+i*50} y="16" width="32" height="5" rx="2" fill="#777a7e"/>)}
          <rect x="28" y="55" width="584" height="142" fill="url(#audit-horizon)"/>
          <path d="M28 169 L177 101 L283 144 L396 76 L612 175 V197 H28Z" fill="#20262a"/>
          <path d="M28 184 L242 130 L381 184 L481 142 L612 181 V197 H28Z" fill="#303639"/>
          <rect x="49" y="80" width="200" height="12" rx="2" fill="#e2ded4"/>
          <rect x="49" y="103" width="150" height="6" rx="2" fill="#b2aca3"/>
          <rect x="49" y="126" width="76" height="21" rx="2" fill="#96816a"/>
          {[0,1,2].map(i=><g key={i} transform={`translate(${28+i*198} 220)`}><rect width="188" height="48" fill="url(#audit-glass)"/><rect y="59" width="124" height="6" rx="2" fill="#888a8b"/><rect y="72" width="98" height="4" rx="2" fill="#626569"/></g>)}
          <rect x="28" y="318" width="122" height="5" rx="2" fill="#696d71"/>
          <rect x="28" y="333" width="75" height="4" rx="2" fill="#55595e"/>
          <g className={styles.target} data-audit-target={stage}>
            <rect x="219" y="211" width="202" height="90" rx="2" stroke="#e6b781" strokeWidth="1.8" strokeDasharray="6 5" fill="#d4b18a" fillOpacity=".065"/>
            <path d="M219 228 V211 H236 M404 211 H421 V228 M421 284 V301 H404 M236 301 H219 V284" fill="none" stroke="#f2cf9f" strokeWidth="3"/>
            <circle cx="421" cy="211" r="5" fill="#f2cf9f"/>
          </g>
        </svg>
        <div className={styles.scanLine}/>
      </div>
      <div className={styles.signal} data-signal-stage={stage}><i/><span/><i/><span/><i/></div>
      <div className={styles.record} data-record-stage={stage}>
        <div className={styles.recordTop}><span>Workflow specimen</span><span>{stage==="inspect"?"01":stage==="track"?"02":"03"}</span></div>
        <div className={styles.recordBody}>
          <svg width="44" height="44" viewBox="0 0 44 44" className={styles.recordIcon}>
            {stage==="inspect"?<><circle cx="19" cy="19" r="10"/><path d="M26 26 L36 36"/></>:stage==="track"?<><rect x="9" y="8" width="26" height="28" rx="3"/><path d="M15 17 H29 M15 23 H29 M15 29 H24"/></>:<><circle cx="22" cy="22" r="14"/><path d="M15 22 L20 27 L30 17"/></>}
          </svg>
          <div><small>{stages.find(item=>item.id===stage)!.label}</small><strong>{stages.find(item=>item.id===stage)!.status}</strong></div>
        </div>
        <div className={styles.recordFooter}>{stages.find(item=>item.id===stage)!.annotation}</div>
      </div>
    </div>
  );
}

export default function CrmIntelligenceChapter() {
  const [selected,setSelected]=useState<StageId>("inspect");
  const active=stages.find(stage=>stage.id===selected)!;
  return (
    <CaseSection id="website-intelligence" className={styles.chapter} labelledBy="intelligence-heading">
      <header className={styles.heading}>
        <p className="section-index">Website intelligence / Workflow</p>
        <h2 id="intelligence-heading">From finding<br/>to resolution.</h2>
        <p className={styles.lede}>Website audits and client relationships belong in the same operational context. The value of a finding is in what happens after it is discovered.</p>
      </header>
      <figure className={styles.exhibit} data-crm-intelligence="r04-07" data-active-stage={selected}>
        <AuditSpecimen stage={selected}/>
        <div className={styles.console}>
          <p className={styles.eyebrow}>Explore the workflow</p>
          <div className={styles.steps} role="group" aria-label="Illustrative website audit workflow">
            {stages.map((stage,i)=><button key={stage.id} type="button" aria-pressed={selected===stage.id} onClick={()=>setSelected(stage.id)}><small>0{i+1}</small><span>{stage.label}</span></button>)}
          </div>
          <div className={styles.readout} role="status" aria-live="polite" aria-atomic="true">
            <span className={styles.status}><i/>{active.status}</span>
            <h3>{active.title}</h3>
            <p>{active.description}</p>
          </div>
        </div>
        <figcaption>Conceptual workflow, not a product screenshot or an actual website audit. No client data, measured results or live requests are used. The stages describe the intended operational journey, not verified CRM status names or automated remediation capabilities.</figcaption>
      </figure>
      <div className={styles.principle}>
        <p className="section-index">Product design principle</p>
        <h3>Intelligence should lead to action.</h3>
        <p>The CRM brings websites, audits, issue tracking and client workflows together. Keeping those concerns in one product is the foundation for connecting an identified concern to the work needed to address it.</p>
      </div>
    </CaseSection>
  );
}
