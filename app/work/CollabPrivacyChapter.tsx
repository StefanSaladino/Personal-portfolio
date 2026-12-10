"use client";
/* eslint-disable @next/next/no-img-element */
import {useState} from "react";
import {CaseSection} from "./CaseStudyPrimitives";
import {ANSWERS,INITIAL,privacyEvent,perspective,type Role,type Answer} from "./collab-privacy-demo.mjs";
import styles from "./CollabPrivacyChapter.module.css";
const CAPTURE="/projects/collaborative-pwa-private-blurred.png";

/** A product-inspired editorial exhibit. All example values are public fictional data. */
export default function CollabPrivacyChapter({src=CAPTURE}:{src?:string}){
 const [state,setState]=useState(INITIAL),[role,setRole]=useState<Role>("partner"),[answer,setAnswer]=useState<Answer>("Cappuccino");
 const view=perspective(state,role),revealed=state.phase==="revealed";
 const reset=()=>{setState(INITIAL);setRole("partner");setAnswer("Cappuccino");};
 return <CaseSection id="privacy" className={styles.chapter} labelledBy="privacy-heading">
  <div className={styles.edition}><span>04 / Privacy and ownership</span><span>Hidden-answer bets / Product story</span></div>
  <div className={styles.intro}>
   <h2 id="privacy-heading">Some things<br/><em>stay yours.</em></h2>
   <p>Sharing a space doesn't mean sharing every answer. A hidden prediction makes the difference tangible: one person knows the prediction, the other supplies the real answer, and the app reveals both only at the appropriate stage.</p>
  </div>
  <div className={styles.exhibit} data-collab-privacy="r04-21" data-privacy-role={role} data-privacy-phase={state.phase}>
   <div className={styles.meta}><span>Illustrative interaction / Fictional coffee prediction</span><span>No live account</span></div>
   <div className={styles.roleSwitch} role="group" aria-label="Choose the perspective">
    <button type="button" aria-pressed={role==="owner"} onClick={()=>setRole("owner")}>Prediction owner</button>
    <button type="button" aria-pressed={role==="partner"} onClick={()=>setRole("partner")}>Answering partner</button>
   </div>
   <div className={styles.scene}>
    <figure className={styles.product}>
     <div className={styles.capture}><img src={src} width={1013} height={2048} alt="Original shared-home interface with private names redacted" loading="lazy" decoding="async"/><div className={styles.highlight} aria-hidden="true"/></div>
     <figcaption>Original product capture / Make a bet</figcaption>
    </figure>
    <div className={styles.reveal}>
     <div className={styles.story}><p className={styles.label}>{role==="owner"?"Prediction owner":"Answering partner"}</p><h3>What will they order?</h3><p>Example question, already created by the prediction owner.</p></div>
     <div className={styles.prediction} data-visible={view.prediction!==null}>
      <span className={styles.label}>Hidden prediction</span>
      <div className={styles.predictionValue} key={view.prediction??"hidden"}>{view.prediction??"Not revealed"}</div>
      <p>{revealed?"Visible to both participants.":role==="owner"?"Visible to you, withheld from your partner.":"The server returns null for this field until reveal."}</p>
     </div>
     <div className={styles.response} aria-live="polite" aria-atomic="true">
      {revealed?<><p className={styles.label}>Submitted answer</p><strong>{view.submitted}</strong><p>{view.exactMatch?"Exact match. The prediction owner is the suggested winner.":"No exact match. The answering partner is the suggested winner."}</p><p className={styles.pending}>Settlement awaiting confirmation</p></>:<><p className={styles.label}>{state.phase==="pending"?"Invitation pending":"Accepted · Awaiting answer"}</p><p>{role==="owner"?"Only the designated partner can submit the real answer.":state.phase==="pending"?"Accept the example challenge to submit an answer.":"Choose the actual coffee order to reveal the prediction."}</p></>}
     </div>
     {view.canAccept&&<button type="button" className={styles.primary} onClick={()=>setState(s=>privacyEvent(s,"accept"))}>Accept example challenge</button>}
     {view.canSubmit&&<div className={styles.answerControls}>
      <div className={styles.answers} role="group" aria-label="Actual coffee order">{ANSWERS.map(item=><button type="button" key={item} aria-pressed={answer===item} onClick={()=>setAnswer(item)}>{item}</button>)}</div>
      <button type="button" className={styles.primary} onClick={()=>setState(s=>privacyEvent(s,"submit",answer))}>Submit and reveal</button>
     </div>}
     {!revealed&&role==="owner"&&<button type="button" className={styles.primary} onClick={()=>setRole("partner")}>View partner perspective</button>}
     {revealed&&<button type="button" className={styles.primary} onClick={reset}>Try another outcome</button>}
    </div>
   </div>
   <div className={styles.foot}><p>Switch perspectives at any stage. The example deliberately uses a known fictional prediction; it illustrates permissions rather than testing actual security.</p><button type="button" onClick={reset}>Reset example</button></div>
  </div>
  <div className={styles.boundary}>
   <div><p className={styles.label}>01 / Before the reveal</p><h3>Private by design.</h3><p>The hidden-answer table has RLS enabled and no direct browser access. The authorized read function withholds the prediction from the answering partner while it is pending.</p></div>
   <div><p className={styles.label}>02 / At the reveal</p><h3>Not just a visual effect.</h3><p>The designated partner submits an answer to a server-side function. It compares the normalized values, reveals the result and creates a proposed settlement awaiting confirmation.</p></div>
  </div>
 </CaseSection>;
}
