"use client";

import {useState} from "react";
import {CaseSection} from "./CaseStudyPrimitives";
import {SCENARIOS,exampleScore,type ExampleScore} from "./topset-competition-demo.mjs";
import styles from "./TopSetCompetitionChapter.module.css";

const components:{key:keyof Pick<ExampleScore,"lifting"|"exercise"|"progression"|"cardio">;label:string;cap:number}[]=[
 {key:"lifting",label:"Qualifying lifting day",cap:50},
 {key:"exercise",label:"Distinct exercise completion",cap:30},
 {key:"progression",label:"Personal progression",cap:30},
 {key:"cardio",label:"Best eligible cardio bonus",cap:15}
];

export default function TopSetCompetitionChapter(){
 const [selected,setSelected]=useState(0);
 const scenario=SCENARIOS[selected];
 const scores=scenario.people.map(exampleScore);
 return <CaseSection id="competition" className={styles.chapter} labelledBy="competition-heading">
  <div className={styles.edition}><span>Fair competition / Scoring design</span><span>lifting-v1 · Versioned rules</span></div>
  <div className={styles.heading}>
   <h2 id="competition-heading">Compete against<br/><em>your own baseline.</em></h2>
   <p>Absolute strength is not an XP multiplier. Top Set rewards qualifying training, distinct exercise completion and improvements against a person's own established performance. Daily limits keep repeated logging from becoming a shortcut.</p>
  </div>
  <div className={styles.exhibit} data-topset-competition="r04-28" data-scenario={scenario.id}>
   <div className={styles.exhibitTop}><span>Scoring comparison / Hypothetical scoring dates</span><span>Illustration only · No live standings</span></div>
   <div className={styles.options} role="group" aria-label="Choose a scoring comparison">
    {SCENARIOS.map((item,index)=><button type="button" key={item.id} aria-pressed={selected===index} onClick={()=>setSelected(index)}>{item.label}</button>)}
   </div>
   <div className={styles.comparisonTitle}><h3>{scenario.title}</h3><p>{scenario.detail}</p></div>
   <div className={styles.scoreboard} aria-live="polite" aria-atomic="true">
    <div className={styles.athletes}>
     {scenario.people.map((person,i)=><div className={styles.athlete} key={person.name}>
      <p className={styles.label}>{person.name}</p>
      <p className={styles.score}>{scores[i].total}<small> XP</small></p>
      <p>{person.note}</p>
     </div>)}
    </div>
    <div className={styles.tableWrap}>
     <table className={styles.table}>
      <caption>Example scoring components and daily maximums</caption>
      <thead><tr><th scope="col">Award</th><th scope="col">First example</th><th scope="col">Second example</th><th scope="col">Daily max</th></tr></thead>
      <tbody>{components.map(c=><tr key={c.key}><th scope="row">{c.label}</th><td>{scores[0][c.key]}</td><td>{scores[1][c.key]}</td><td>{c.cap}</td></tr>)}</tbody>
      <tfoot><tr><th scope="row">Total XP</th><td>{scores[0].total}</td><td>{scores[1].total}</td><td>125</td></tr></tfoot>
     </table>
    </div>
    <div className={styles.weekly}><p className={styles.label}>Weekly lifting goal</p>{scores.map((s,i)=><p key={i}>{scenario.people[i].name}: {s.liftingDay?"One qualifying lifting day":"No qualifying lifting day"}</p>)}</div>
   </div>
   <p className={styles.caption}>The examples assume completed, otherwise eligible in-app activities and exercises with at least two completed working sets each. Progression examples use weighted e1RM observations from qualifying sessions. This local illustration covers the documented award amounts, not the full server reconciliation engine, and never awards actual XP. The activities are not training recommendations.</p>
  </div>
  <div className={styles.rules}>
   <div><p className={styles.label}>Eligibility before awards</p><h3>Training has to qualify.</h3><p>A lifting session must be completed, last at least 15 active minutes and contain at least four completed working sets, subject to the six-hour automatic qualification limit. Warmups do not count. Additional qualifying sessions on the same date do not stack the 50 XP lifting award.</p></div>
   <div><p className={styles.label}>Consistency without a loophole</p><h3>Recognition, not extra XP.</h3><p>Weekly targets count distinct qualifying lifting dates. Cardio does not count toward that goal, and consistency streaks and badges provide recognition without awarding extra XP.</p></div>
   <div><p className={styles.label}>Authoritative persistence</p><h3>The ledger is not client-owned.</h3><p>The database derives scoring events from persisted source data. Reconciliation replaces derived history rather than stacking duplicate awards, and historical corrections can change later progression. The interface reads that result; it does not grant itself points.</p></div>
  </div>
 </CaseSection>;
}
