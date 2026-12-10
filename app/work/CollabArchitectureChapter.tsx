"use client";

import { useState } from "react";
import { CaseSection } from "./CaseStudyPrimitives";
import { TRACES } from "./collab-architecture-traces";
import styles from "./CollabArchitectureChapter.module.css";

export default function CollabArchitectureChapter() {
  const [selected, setSelected] = useState(0);
  const [step, setStep] = useState(0);
  const trace = TRACES[selected];
  const stage = trace.stages[step];
  const final = step === trace.stages.length - 1;
  function selectTrace(index: number) {
    setSelected(index);
    setStep(0);
  }

  return <CaseSection id="architecture" className={styles.chapter} labelledBy="architecture-heading">
    <div className={styles.edition}><span>05 / System architecture</span><span>React · Supabase · PostgreSQL</span></div>
    <div className={styles.intro}>
      <h2 id="architecture-heading">One shared space.<br/><em>Different boundaries.</em></h2>
      <p>The interface is only the surface. Underneath, identity, membership and database rules determine which records can be read and which actions are allowed.</p>
    </div>
    <div className={styles.exhibit} data-collab-architecture="r04-22" data-trace={trace.id} data-step={step}>
      <div className={styles.exhibitTop}><span>Request anatomy / Interactive editorial model</span><span>Source-based · Not a live query</span></div>
      <div className={styles.selector} role="group" aria-label="Select an example request">
        {TRACES.map((item,index)=><button type="button" key={item.id} aria-pressed={selected===index} onClick={()=>selectTrace(index)}><span className={styles.selectorIndex}>0{index+1}</span>{item.label}</button>)}
      </div>
      <div className={styles.traceHeading}><h3>{trace.label}</h3><p>{trace.summary}</p></div>
      <div className={styles.workspace}>
        <ol className={styles.layers} aria-label="Request layers">
          {trace.stages.map((item,index)=><li key={item.name} data-active={step===index} data-passed={index<step}>
            <button type="button" aria-current={step===index?"step":undefined} onClick={()=>setStep(index)}>
              <span className={styles.layerNumber}>0{index+1}</span><span className={styles.layerName}>{item.name}</span><span className={styles.layerState}>{step===index?"Inspecting":index<step?"Traced":"Inspect"}</span>
            </button>
          </li>)}
        </ol>
        <div className={styles.readout}>
          <div className={styles.readoutBody} key={trace.id+"-"+step} aria-live="polite" aria-atomic="true">
            <p className={styles.label}>Layer 0{step+1} / 04</p>
            <h4>{stage.name}</h4>
            <p>{stage.detail}</p>
            <div className={styles.source}><span>Implementation reference</span><code>{stage.source}</code></div>
          </div>
          <div className={styles.controls}>
            <button type="button" disabled={step===0} onClick={()=>setStep(s=>Math.max(0,s-1))}>Previous layer</button>
            <button type="button" className={styles.primary} onClick={()=>setStep(s=>final?0:Math.min(trace.stages.length-1,s+1))}>{final?"Replay trace":"Inspect next layer"}</button>
          </div>
        </div>
      </div>
      <div className={styles.receipt} data-complete={final} aria-live="polite">
        <span className={styles.label}>Request result / {final?"Traced":"Preview"}</span>
        <strong>{trace.result}</strong><p>{trace.outcome}</p>
      </div>
      <p className={styles.caption}>A conceptual walkthrough of documented database rules. It does not run SQL, access an account, or verify live permissions. The examples describe distinct operations rather than a universal request pipeline.</p>
    </div>
    <div className={styles.closing}><p className={styles.label}>The architectural principle</p><p>Share the workspace.<br/>Keep authority with the data.</p></div>
  </CaseSection>;
}
