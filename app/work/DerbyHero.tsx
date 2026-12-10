"use client";
/* eslint-disable @next/next/no-img-element */
import {useState} from "react";
import type {CaseStudyData} from "./CaseStudy";
import {CaseSection} from "./CaseStudyPrimitives";
import styles from "./DerbyHero.module.css";

const PHOTO="https://cdn.stocksnap.io/img-thumbs/960w/baseball-ball_TXQJEEV01S.jpg";
const CREDIT="https://stocksnap.io/photo/baseball-ball-TXQJEEV01S";
const specimens=[
 {id:"velocity",label:"Exit velocity",symbol:"v",unit:"mph",question:"How fast does it leave the bat?",description:"The speed immediately after contact. The actual practice interface reports exit velocity after each resolved pitch."},
 {id:"angle",label:"Launch angle",symbol:"θ",unit:"deg",question:"In which direction does it leave the bat?",description:"The initial vertical angle of flight. Together with speed, it helps explain the difference between a ground ball and a towering fly ball. Launch angle is a reported practice metric."},
 {id:"spin",label:"Spin",symbol:"ω",unit:"rpm",question:"What changes as the ball rotates?",description:"Spin can influence aerodynamic forces on a real baseball. This is a physical reference, not a claim about the game's spin implementation."},
 {id:"gravity",label:"Gravity",symbol:"g",unit:"m/s²",question:"What brings it back down?",description:"Gravity accelerates a real ball downward. The actual game-core flight model and its constants require separate source verification."}
] as const;
type SpecimenId=typeof specimens[number]["id"];

export default function DerbyHero({data}:{data:Pick<CaseStudyData,"index"|"kicker"|"title"|"accent"|"thesis">}){
 const [selected,setSelected]=useState<SpecimenId>("velocity");
 const current=specimens.find(s=>s.id===selected)??specimens[0];
 return <CaseSection id="opening-pitch" className={`case-hero ${styles.laboratory}`} labelledBy="case-title">
  <div className={styles.exhibit} data-derby-laboratory="anatomy-01">
   <header className={styles.mast}><p>CASE STUDY / {data.index}</p><p>ANATOMY OF A GAME</p><p>SPECIMEN 01 / BASEBALL</p></header>
   <div className={styles.heroGrid}>
    <div className={styles.intro}>
     <div className={`case-title ${styles.title}`}>
      <p>{data.kicker}</p>
      <h1 id="case-title"><span className="case-title-line case-title-base">{data.title}</span>{" "}<span className="case-title-line case-title-accent">{data.accent}</span></h1>
     </div>
     <p className={styles.thesis}>One swing.<br/>An entire system.</p>
     <p className={styles.introText}>{data.thesis} This study examines what happens between input, contact, flight and the recorded result.</p>
     <div className={styles.tech}><span>REACT</span><span>PHASER</span><span>TYPESCRIPT</span></div>
    </div>
    <div className={styles.instrument}>
     <figure className={styles.specimen} data-selected-specimen={selected}>
      <div className={styles.photo}>
       <img src={PHOTO} width={960} height={638} alt="Close-up photograph of worn baseball leather and red stitching" fetchPriority="high" decoding="async" referrerPolicy="no-referrer" onError={e=>{e.currentTarget.hidden=true;}}/>
       <span className={styles.photoIndex} aria-hidden="true">FIG. 01</span>
       <span className={styles.symbol} aria-hidden="true">{current.symbol}</span>
       <span className={styles.photoLabel}>{current.label} / {current.unit}</span>
      </div>
      <figcaption><span>Physical reference</span><a href={CREDIT} target="_blank" rel="noreferrer">Kai Oberhäuser / CC0</a></figcaption>
     </figure>
     <div className={styles.selector} role="group" aria-label="Inspect physical variables">
      {specimens.map((item,i)=><button key={item.id} type="button" aria-pressed={selected===item.id} onClick={()=>setSelected(item.id)}><span>0{i+1}</span><strong>{item.label}</strong></button>)}
     </div>
     <div className={styles.readout} role="status" aria-live="polite">
      <p className={styles.kicker}>Specimen note / {current.label}</p>
      <h2>{current.question}</h2>
      <p>{current.description}</p>
      <p className={styles.disclosure}>Conceptual physical reference. No measured gameplay values.</p>
     </div>
    </div>
   </div>
  </div>
 </CaseSection>;
}
