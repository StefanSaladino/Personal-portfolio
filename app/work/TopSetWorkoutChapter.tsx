"use client";

import {useState} from "react";
import {CaseSection} from "./CaseStudyPrimitives";
import {EXAMPLES,makeExample,setAction,displayWeight,type Variant,type Unit} from "./topset-workout-demo.mjs";
import styles from "./TopSetWorkoutChapter.module.css";

const variants:Variant[]=["standard","drop","pyramid"];

/** A training-log editorial exhibit, not a replica of Top Set or a real account. */
export default function TopSetWorkoutChapter(){
 const [state,setState]=useState(()=>makeExample("standard"));
 const [unit,setUnit]=useState<Unit>("kg");
 const example=EXAMPLES[state.variant];
 const advanced=state.variant!=="standard";
 const completed=state.sets.filter(set=>set.complete).length;
 const stageCount=state.sets.reduce((n,set)=>n+set.stages.length,0);
 return <CaseSection id="interface" className={styles.chapter} labelledBy="interface-heading">
  <div className={styles.edition}><span>Active workout / Set tracking</span><span>Product design and domain model</span></div>
  <div className={styles.intro}>
   <h2 id="interface-heading">Every set.<br/><em>Its own record.</em></h2>
   <p>In the gym, the interface needs to get out of the way. The active workout keeps the session clock, exercise and set entry close to the task. Behind that simplicity, each set has a distinct identity, load, repetitions and completion state.</p>
  </div>
  <div className={styles.exhibit} data-topset-workout="r04-26" data-variant={state.variant}>
   <div className={styles.exhibitTop}><span>Training ledger / Barbell bench press</span><span>Interactive example · Not the application UI</span></div>
   <div className={styles.toolbar}>
    <div className={styles.options} role="group" aria-label="Choose a logical set example">
     {variants.map(v=><button type="button" key={v} aria-pressed={state.variant===v} onClick={()=>setState(makeExample(v))}>{EXAMPLES[v].label}</button>)}
    </div>
    <div className={styles.units} role="group" aria-label="Display weight units">
     {(["kg","lb"] as const).map(u=><button type="button" key={u} aria-pressed={unit===u} onClick={()=>setUnit(u)}>{u}</button>)}
    </div>
   </div>
   <div className={styles.ledgerHeading}><h3>{example.label}</h3><p>{example.description}</p></div>
   <div className={styles.ledger}>
    {state.sets.map(set=><article key={set.id} className={styles.entry} data-complete={set.complete}>
     <div className={styles.entryHeader}>
      <div><span className={styles.label}>Logical set</span><h4>Set {set.id}</h4></div>
      <span className={styles.state}>{set.complete?"Completed":"Draft"}</span>
     </div>
     <div className={styles.stages}>
      {set.stages.map((stage,i)=><div className={styles.stage} key={i}>
       <span className={styles.stageName}>{advanced?"Stage "+(i+1):"Recorded load"}</span>
       <div className={styles.load}><strong>{displayWeight(stage.kg,unit)}</strong><span>{unit}</span></div>
       <div className={styles.repBlock}>
        <strong>{stage.reps}</strong><span>reps</span>
        {!set.complete&&<div className={styles.adjust} role="group" aria-label={"Edit repetitions for set "+set.id+(advanced?", stage "+(i+1):"")}>
         <button type="button" aria-label={"Decrease reps, set "+set.id+", stage "+(i+1)} disabled={stage.reps<=1} onClick={()=>setState(s=>setAction(s,{type:"reps",id:set.id,stage:i,delta:-1}))}>−</button>
         <button type="button" aria-label={"Increase reps, set "+set.id+", stage "+(i+1)} disabled={stage.reps>=30} onClick={()=>setState(s=>setAction(s,{type:"reps",id:set.id,stage:i,delta:1}))}>+</button>
        </div>}
       </div>
      </div>)}
     </div>
     <div className={styles.entryActions}>
      <button type="button" onClick={()=>setState(s=>setAction(s,{type:"toggle",id:set.id}))}>{set.complete?"Reopen set":"Mark set complete"}</button>
      {!advanced&&set.id===1&&<button type="button" disabled={state.sets.length>1} onClick={()=>setState(s=>setAction(s,{type:"copy"}))}>Copy set</button>}
     </div>
    </article>)}
   </div>
   <div className={styles.receipt} aria-live="polite" aria-atomic="true">
    <div><span className={styles.label}>Logical workout structure</span><p>{state.sets.length} {state.sets.length===1?"set":"sets"} · {completed} completed{advanced?" · "+stageCount+" stages":""}</p></div>
    <div><span className={styles.label}>Storage model</span><p>{advanced?example.record:state.sets.length===1?"One independent set row":"Two independent set rows"}</p></div>
    <button type="button" onClick={()=>setState(makeExample(state.variant))}>Reset example</button>
   </div>
   <p className={styles.caption}>Illustrative values only. Change units, copy the working set, adjust draft repetitions or complete the whole advanced set. This local demonstration does not save a workout, award XP or contact a server. The displayed values are not workout recommendations.</p>
  </div>
  <div className={styles.context}>
   <div><p className={styles.label}>Why the distinction matters</p><h3>Copy is not completion.</h3><p>In the actual application, copying a set creates a new independent row with the copied values and an incomplete state. The original remains unchanged when the new entry is edited.</p></div>
   <div><p className={styles.label}>One model, different workflows</p><h3>Stages are not extra sets.</h3><p>Advanced sets retain one logical parent. Ordered child stages preserve load and repetitions, while an atomic save updates the parent and its stages together. Switching between kg and lb changes the display, not the stored canonical kilograms.</p></div>
  </div>
  <p className={styles.foot}>The active-session interface also supports exercise ordering, warmups, working sets, bodyweight modes, pause/resume and explicit Finish confirmation. The original application uses guarded workout RPCs; this exhibit intentionally covers only a small subset of the logging experience.</p>
 </CaseSection>;
}
