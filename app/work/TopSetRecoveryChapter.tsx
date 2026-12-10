"use client";

import {useState} from "react";
import {CaseSection} from "./CaseStudyPrimitives";
import {RECOVERY_PATHS,advance,previous} from "./topset-recovery-demo.mjs";
import styles from "./TopSetRecoveryChapter.module.css";

export default function TopSetRecoveryChapter(){
 const [selected,setSelected]=useState(0),[step,setStep]=useState(0);
 const path=RECOVERY_PATHS[selected],stage=path.stages[step],last=step===path.stages.length-1;
 const unit=path.kind==="ADD_SET"?"sets":"reps";
 const key=path.kind==="ADD_SET"?"example-add-01":"example-save-01";
 return <CaseSection id="recovery" className={styles.chapter} labelledBy="recovery-heading">
  <div className={styles.edition}><span>Offline resilience / Recovery design</span><span>IndexedDB · Ordered replay · Revision guards</span></div>
  <div className={styles.heading}>
   <h2 id="recovery-heading">The interruption<br/><em>is not the end.</em></h2>
   <p>A workout can outlast a connection, a closed tab or a lost response. Top Set keeps recoverable workout state and ordered mutation intentions separate from the authoritative server record, so an interruption does not have to become a duplicate or a silent overwrite.</p>
  </div>
  <div className={styles.exhibit} data-topset-recovery="r04-29" data-path={path.id} data-stage={step}>
   <div className={styles.exhibitTop}><span>Recovery trace / Local explanatory model</span><span>Hypothetical state · No network activity</span></div>
   <div className={styles.options} role="group" aria-label="Choose an interruption">
    {RECOVERY_PATHS.map((item,index)=><button type="button" key={item.id} aria-pressed={selected===index} onClick={()=>{setSelected(index);setStep(0);}}>{item.label}</button>)}
   </div>
   <div className={styles.pathTitle}><h3>{path.label}</h3><p>{path.description}</p></div>
   <ol className={styles.timeline} aria-label="Recovery steps">
    {path.stages.map((item,index)=><li key={item.title}><button type="button" aria-current={index===step?"step":undefined} onClick={()=>setStep(index)}><span className={styles.stepNo}>{String(index+1).padStart(2,"0")}</span><span>{item.title}</span></button></li>)}
   </ol>
   <div className={styles.state} aria-live="polite" aria-atomic="true">
    <div className={styles.stateHeading}><p className={styles.label}>Step {step+1} of {path.stages.length}</p><h4>{stage.title}</h4><p>{stage.detail}</p></div>
    <div className={styles.records}>
     <div className={styles.record}><p className={styles.label}>Device / Recovered view</p><p className={styles.value}>{stage.device} <small>{unit}</small></p><p>Local example state</p></div>
     <div className={styles.record}><p className={styles.label}>Server / Authoritative</p><p className={styles.value}>{stage.server} <small>{unit}</small></p><p>{stage.revision===null?"Persisted workout sets":"Revision "+stage.revision}</p></div>
    </div>
    <dl className={styles.journal}>
     <div><dt>Mutation identity</dt><dd><code>{key}</code></dd></div>
     <div><dt>Operation</dt><dd><code>{path.kind}</code></dd></div>
     <div><dt>Queue state</dt><dd data-queue={stage.queue}>{stage.queue}</dd></div>
     <div><dt>Server receipt</dt><dd>{stage.receipt?"Stored":"None"}</dd></div>
     <div><dt>{path.id==="retry"?"Failed attempts / cycle":"Network attempts / example"}</dt><dd>{stage.attempt}</dd></div>
    </dl>
   </div>
   <div className={styles.controls}>
    <button type="button" disabled={step===0} onClick={()=>setStep(previous(step))}>Previous step</button>
    <button type="button" className={styles.primary} onClick={()=>setStep(last?0:advance(path,step))}>{last?"Replay trace":path.id==="conflict"&&step===2?"Use server version":path.id==="retry"&&step===4?"Retry sync":"Next step"}</button>
   </div>
   <p className={styles.caption}>This local, step-by-step illustration uses fictional values and shortened example keys. It does not access IndexedDB, modify a real workout, change connectivity or call Supabase. A pending item remains ordered even if the server has already committed it. The device view may remain behind until acknowledgment and reconciliation.</p>
  </div>
  <div className={styles.notes}>
   <div><p className={styles.label}>Durable local recovery</p><h3>Read before deciding.</h3><p>The application waits for asynchronous recovery and queue hydration before concluding that saved state is absent. IndexedDB is the primary persistence boundary, with a best-effort fallback where storage is restricted. Browser storage can still be evicted.</p></div>
   <div><p className={styles.label}>Exact request identity</p><h3>One mutation. One effect.</h3><p>The database gateway commits a mutation and its receipt together. Replaying the same user-scoped key and identical request returns the stored result. A new stale-revision request instead stops at the conflict boundary.</p></div>
   <div><p className={styles.label}>Bounded resilience</p><h3>Not everything is offline.</h3><p>Existing set edits can be queued within the recovery contract. Structural and lifecycle operations such as finishing or cancelling need a safe server boundary. Automatic retries are bounded and stale queued requests expire rather than being sent indefinitely.</p></div>
  </div>
 </CaseSection>;
}
