/* eslint-disable @next/next/no-img-element */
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
      <div className={styles.inspectionPhoto} data-audit-target={stage}>
        <img className={styles.inspectionImage} src="/software-media/crm/inspection.webp" width={886} height={442} alt="" loading="lazy" decoding="async"/>
      </div>
      <div className={styles.signal} data-signal-stage={stage}><i/><span/><i/><span/><i/></div>
      <div className={styles.record} data-record-stage={stage}>
        <div className={styles.recordTop}><span>Workflow specimen</span><span>{stage==="inspect"?"01":stage==="track"?"02":"03"}</span></div>
        <div className={styles.recordBody}>
          <span className={styles.recordNumber}>{stage==="inspect"?"01":stage==="track"?"02":"03"}</span>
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
