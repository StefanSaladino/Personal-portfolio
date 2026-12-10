"use client";
import {useState} from "react";
import {CaseSection} from "./CaseStudyPrimitives";
import {INITIAL,EVENTS,traceEvent} from "./collab-sync-trace.mjs";
import styles from "./CollabSyncChapter.module.css";

const descriptions=[
 {label:"Initial state",title:"One record, two views.",detail:"Both clients have read the same example date idea. Neither client is the authoritative record.",action:"Commit a planned date"},
 {label:"Write confirmed",title:"The database decides what was saved.",detail:"The service updates the record by its ID and couple ID, returns the saved row, then the initiating page replaces its local copy.",action:"Read from the other client"},
 {label:"Read reconciled",title:"Separate sessions. Consistent data.",detail:"The other client reads the persisted row through its own authorized query. This is an illustrative explicit read, not a claim that date-idea lists automatically subscribe to realtime changes.",action:"Complete newer workspace refresh"},
 {label:"Refresh 02 accepted",title:"The latest request wins.",detail:"The workspace provider increments a request counter on every refresh. In this example request 02 returns before request 01.",action:"Deliver older response"},
 {label:"Refresh 01 ignored",title:"Late responses cannot replace newer state.",detail:"The provider checks requestCounter.current against requestId before applying a response. The older response is discarded instead of overwriting the newer workspace.",action:"Reset trace"},
] as const;
const snippets=[
 {file:"src/services/dateIdeaService.ts",code:".from('date_ideas')\n.update(patch)\n.eq('id', ideaId)\n.eq('couple_id', coupleId)",note:"Scope the update to its record and shared workspace."},
 {file:"src/pages/DateIdeasPage.tsx",code:"const updatedIdea = await patchDateIdea(\n  workspace.couple.id, idea.id, patch\n);",note:"Wait for the database response before updating the local list."},
 {file:"src/contexts/CoupleProvider.tsx",code:"if (requestCounter.current !== requestId) return;",note:"Reject results belonging to a superseded request."},
] as const;

export default function CollabSyncChapter(){
 const [state,setState]=useState(INITIAL);
 const current=descriptions[state.phase];
 const code=snippets[state.phase===0?0:state.phase<3?1:2];
 return <CaseSection id="synchronization" className={styles.chapter} labelledBy="sync-heading">
  <div className={styles.edition}><span>03 / State and synchronization</span><span>Engineering exhibit / Source-backed</span></div>
  <div className={styles.intro}>
   <h2 id="sync-heading">Two clients.<br/><em>One source of truth.</em></h2>
   <p>The hard part isn't displaying the same interface twice. It's keeping independently running clients consistent with persisted data, without letting a late response overwrite a newer state.</p>
  </div>
  <div className={styles.trace} data-collab-sync="r04-20" data-sync-refinement="database-trace" data-trace-phase={state.phase}>
   <div className={styles.traceHeader}><span>Illustrative local trace</span><span>Example record / No live account</span></div>
   <div className={styles.record}>
    <div className={styles.recordHead}><span>Persisted record</span><span>public.date_ideas</span></div>
    <p className={styles.recordTitle}>Weekend walk</p>
    <div className={styles.recordValue}><span>status</span><strong key={state.saved}>{state.saved}</strong></div>
   </div>
   <div className={styles.views}>
    <div><p>Client A / Initiating session</p><strong key={"a"+state.author}>{state.author}</strong><span>{state.phase===0?"Initial read":"Returned saved row"}</span></div>
    <div><p>Client B / Independent session</p><strong key={"b"+state.reader}>{state.reader}</strong><span>{state.phase<2?"Previous read":"Explicit authorized read"}</span></div>
   </div>
   <div className={styles.refresh} data-ignored={state.ignored}>
    <p className={styles.label}>Workspace refresh ordering / Separate example</p>
    <div className={styles.requests}><span>Request 01 <strong>{state.phase<3?"Not run":state.ignored?"Ignored":"In flight"}</strong></span><span>Request 02 <strong>{state.phase<3?"Not run":"Accepted"}</strong></span></div>
   </div>
   <div className={styles.explain} aria-live="polite" aria-atomic="true">
    <p className={styles.label}>{String(state.phase+1).padStart(2,"0")} / 05 · {current.label}</p>
    <h3>{current.title}</h3><p>{current.detail}</p>
   </div>
   <div className={styles.controls}>
    <button type="button" className={styles.primary} onClick={()=>setState(s=>traceEvent(s,EVENTS[s.phase]))}>{current.action}</button>
    <button type="button" className={styles.reset} disabled={state.phase===0} onClick={()=>setState(INITIAL)}>Start over</button>
   </div>
   <ol className={styles.progress} aria-label="Trace steps">{descriptions.map((item,i)=><li key={item.label} aria-current={i===state.phase?"step":undefined} data-complete={i<state.phase}><span>{String(i+1).padStart(2,"0")}</span><span>{item.label}</span></li>)}</ol>
  </div>
  <div className={styles.evidence}>
   <div><p className={styles.label}>From the actual source</p><h3>Consistency is implemented, not implied.</h3><p>{code.note}</p></div>
   <figure className={styles.source}><figcaption>{code.file} / excerpt</figcaption><pre key={code.file}><code>{code.code}</code></pre></figure>
  </div>
  <div className={styles.realtime}><p className={styles.label}>Where realtime enters</p><h3>Persisted state and live delivery are different responsibilities.</h3><p>The note migration adds <code>public.notes</code> to the <code>supabase_realtime</code> publication. The separate recipient claim function handles pending next-login delivery. The date-idea trace above demonstrates persisted writes and explicit reads, not a live network test.</p></div>
 </CaseSection>;
}
