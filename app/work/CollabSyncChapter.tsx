"use client";
/* eslint-disable @next/next/no-img-element */
import {useState} from "react";
import {CaseSection} from "./CaseStudyPrimitives";
import {NOTE,STEPS,nextNoteStep} from "./collab-note-demo.mjs";
import styles from "./CollabSyncChapter.module.css";

const CAPTURE="/projects/collaborative-pwa-private-blurred.png";

/** A labeled editorial visualization of the documented flow, not a live app UI. */
export default function CollabSyncChapter({src=CAPTURE}:{src?:string}){
 const [step,setStep]=useState(0);
 const state=STEPS[step];
 return <CaseSection id="synchronization" className={styles.chapter} labelledBy="sync-heading">
  <div className={styles.edition}><span>03 / Real-time synchronization</span><span>React · Supabase Realtime</span></div>
  <div className={styles.intro}>
   <h2 id="sync-heading">A small moment.<br/><em>A shared state.</em></h2>
   <p>A surprise note is more than a message on a screen. It has an author, an intended recipient and a delivery lifecycle. Follow a fictional next-login note through those states.</p>
  </div>
  <div className={styles.stage} data-collab-sync="r04-20" data-note-step={step} data-note-location={state.location}>
   <div className={styles.stageTop}><span>Local demonstration</span><span>Fictional message · No live account</span></div>
   <div className={styles.devices}>
    <figure className={styles.endpoint}>
     <figcaption><span>01 / Author</span><strong>{state.sender}</strong></figcaption>
     <div className={styles.capture}><img src={src} width={1013} height={2048} alt="Original redacted shared-home screen, author perspective" loading="lazy" decoding="async"/></div>
    </figure>
    <figure className={styles.endpoint}>
     <figcaption><span>02 / Recipient</span><strong>{state.recipient}</strong></figcaption>
     <div className={styles.capture}><img src={src} width={1013} height={2048} alt="Same original redacted shared-home screen, recipient perspective" loading="lazy" decoding="async"/></div>
    </figure>
   </div>
   <div className={styles.transfer}>
    <div className={styles.transferLabels} aria-hidden="true"><span>Author</span><span>Recipient</span></div>
    <div className={styles.noteRail}>
     <div className={styles.note} key="same-example-note"><span>{step===0?"Draft":step===1?"Pending claim":step===2?"Seen":"Dismissed"} / Example note</span><p>{NOTE}</p></div>
    </div>
   </div>
   <div className={styles.console}>
    <div className={styles.story} aria-live="polite" aria-atomic="true" key={step}>
     <p className={styles.kicker}>Stage {String(step+1).padStart(2,"0")} / 04</p><h3>{state.title}</h3><p>{state.detail}</p>
    </div>
    <div className={styles.actions}>
     <button className={styles.primary} type="button" onClick={()=>setStep(s=>nextNoteStep(s))}>{state.action}</button>
     <button className={styles.reset} type="button" disabled={step===0} onClick={()=>setStep(0)}>Reset example</button>
    </div>
   </div>
   <ol className={styles.timeline} aria-label="Note lifecycle">
    {STEPS.map((item,i)=><li key={item.label} aria-current={i===step?"step":undefined} data-complete={i<step}><span>{String(i+1).padStart(2,"0")}</span><strong>{item.label}</strong></li>)}
   </ol>
   <p className={styles.credit}>Both screens use the same original shared-home capture. The moving message and statuses are editorial annotations, not recreated app screens. Private names redacted.</p>
  </div>
  <div className={styles.context}>
   <div><p className={styles.kicker}>Live delivery</p><h3>Realtime when connected.</h3><p>The project supports live surprise popups through Supabase Realtime. This example deliberately follows the separate pending next-login path.</p></div>
   <div><p className={styles.kicker}>Ownership boundary</p><h3>Seen is not an edit.</h3><p>Recipient-scoped note functions can record seen and dismissed states without giving the recipient authority to rewrite the author's message.</p></div>
  </div>
 </CaseSection>;
}
