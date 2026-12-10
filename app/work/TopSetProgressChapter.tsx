"use client";

import {useState} from "react";
import {CaseSection} from "./CaseStudyPrimitives";
import {EXAMPLES,compare,type Mode,type Observation} from "./topset-progress-demo.mjs";
import styles from "./TopSetProgressChapter.module.css";

const modes:Mode[]=["weighted","bodyweight"];
const modeLabel:Record<Mode,string>={weighted:"Weighted lift",bodyweight:"Bodyweight lift"};
const outcomes={
 "new-best":{title:"A new personal best.",detail:"The comparable observation exceeds the previous best. In the actual app the authoritative record is read from the server."},
 "retained":{title:"Latest does not mean best.",detail:"The new observation is comparable but lower. It belongs in the exercise history without replacing the existing record."},
 "matched":{title:"The best is matched.",detail:"An equal observation does not exceed the previous best. The record stays in place."},
 "not-comparable":{title:"Recorded, not comparable.",detail:"The observation is outside this metric's comparison rules. It can remain in training history without becoming a personal-best point."}
} as const;
function observationText(o:Observation){
 if(o.mode==="plain")return o.reps+" plain repetitions";
 if(o.mode==="added")return o.reps+" reps with "+o.kg+" kg added";
 if(o.mode==="assisted")return o.reps+" reps with "+o.kg+" kg assistance";
 return o.kg+" kg × "+o.reps+" reps";
}
function metricText(value:number|null,mode:Mode){
 return value===null?"Not comparable":mode==="weighted"?value.toFixed(1):String(value);
}

export default function TopSetProgressChapter(){
 const [mode,setMode]=useState<Mode>("weighted"),[selected,setSelected]=useState(0);
 const example=EXAMPLES[mode],candidate=example.cases[selected],result=compare(mode,selected),outcome=outcomes[result.status];
 return <CaseSection id="progression" className={styles.chapter} labelledBy="progression-heading">
  <div className={styles.edition}><span>Exercise progression / Personal performance</span><span>Comparable observations · Analytics</span></div>
  <div className={styles.heading}>
   <h2 id="progression-heading">The record<br/><em>is yours to beat.</em></h2>
   <p>Progress isn't simply the heaviest weight on the bar. Top Set separates comparable performance, personal bests and recorded workload so that a single training session can tell more than one story.</p>
  </div>
  <div className={styles.exhibit} data-topset-progression="r04-27" data-mode={mode} data-result={result.status}>
   <div className={styles.exhibitTop}><span>Performance comparison / Hypothetical inputs</span><span>No actual workout history</span></div>
   <div className={styles.modeSwitch} role="group" aria-label="Choose a comparison metric">
    {modes.map(m=><button type="button" key={m} aria-pressed={mode===m} onClick={()=>{setMode(m);setSelected(0);}}>{modeLabel[m]}</button>)}
   </div>
   <div className={styles.subject}><h3>{example.name}</h3><p>{example.metric}</p></div>
   <div className={styles.spread}>
    <div className={styles.reference}>
     <p className={styles.label}>Example previous best</p>
     <p className={styles.measure}>{metricText(result.prior,mode)} <small>{example.unit}</small></p>
     <p className={styles.observation}>{observationText(example.baseline)}</p>
    </div>
    <div className={styles.candidate} data-comparable={result.latest!==null}>
     <p className={styles.label}>New example observation</p>
     <p className={styles.measure} data-unavailable={result.latest===null}>{metricText(result.latest,mode)} {result.latest!==null&&<small>{example.unit}</small>}</p>
     <p className={styles.observation}>{observationText(candidate)}</p>
    </div>
   </div>
   <div className={styles.options} role="group" aria-label="Choose a hypothetical next observation">
    {example.cases.map((item,index)=><button type="button" key={item.label} aria-pressed={selected===index} onClick={()=>setSelected(index)}><span>{item.label}</span><small>{observationText(item)}</small></button>)}
   </div>
   <div className={styles.outcome} aria-live="polite" aria-atomic="true">
    <div className={styles.record}>
     <p className={styles.label}>Resulting personal best / Example only</p>
     <p className={styles.recordValue}>{metricText(result.best,mode)} <small>{example.unit}</small></p>
     {result.change!==null&&<p className={styles.observation}>New observation vs prior best: {result.change>0?"+":""}{(result.change*100).toFixed(1)}%</p>}
    </div>
    <div className={styles.explanation}><h4>{outcome.title}</h4><p>{outcome.detail}</p></div>
   </div>
   <div className={styles.method}>
    {mode==="weighted"?<>
     <div><p className={styles.label}>Comparable strength metric</p><p>Epley estimate: load × (1 + reps / 30). Positive load, 1–12 repetitions, completed working-set evidence.</p></div>
     <div><p className={styles.label}>Separate workload metric</p><p>{result.volume} kg·reps for this example set. Weighted volume describes work, not a PR or XP award.</p></div>
    </>:<>
     <div><p className={styles.label}>Comparable repetition metric</p><p>Plain bodyweight working-set repetitions are compared with plain bodyweight repetitions only.</p></div>
     <div><p className={styles.label}>Other training observations</p><p>Added weight and assistance remain visible in analytics. They do not enter the plain-repetition PR trend.</p></div>
    </>}
   </div>
   <p className={styles.caption}>All inputs are fictional, completed working-set examples chosen to illustrate comparison behavior. This is a local explanatory model, not a recreation of the Progress screen, a real training record, an XP calculator or a live server response.</p>
  </div>
  <div className={styles.close}>
   <p className={styles.label}>The actual application</p>
   <div><h3>Performance, history and volume stay distinct.</h3><p>The self-scoped progress read models return authoritative personal-best and exercise-history data. The analytics mapper orders comparable observations chronologically and builds separate volume and PR timelines. A later weaker session never erases the earlier best.</p></div>
  </div>
 </CaseSection>;
}
