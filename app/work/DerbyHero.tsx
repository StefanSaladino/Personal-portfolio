"use client";
/* eslint-disable @next/next/no-img-element, @next/next/no-html-link-for-pages */
import {useEffect,useRef,useState} from "react";
import type {CaseStudyData} from "./CaseStudy";
import {CaseSection} from "./CaseStudyPrimitives";
import {CONTACT_WINDOW_MS,pitchPlan,swingResult,meterPosition} from "./derby-pitch.mjs";
import styles from "./DerbyHero.module.css";

const FIELD="https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/SunTrust_Park_view_behind_home_plate%2C_May_2017.jpg/3840px-SunTrust_Park_view_behind_home_plate%2C_May_2017.jpg";
const BALL="https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Baseball_%28crop%29_transparent.png/500px-Baseball_%28crop%29_transparent.png";
type Mode="intro"|"pitch"|"result";
type Result={kind:"contact"|"early"|"late"|"taken"|"interrupted";delta:number|null};

export default function DerbyHero({data}:{data:Pick<CaseStudyData,"index"|"title"|"accent"|"thesis">}){
 const stage=useRef<HTMLDivElement>(null),ball=useRef<HTMLDivElement>(null),field=useRef<HTMLDivElement>(null);
 const animation=useRef<Animation|null>(null),plan=useRef(pitchPlan(0)),attempt=useRef(0);
 const phase=useRef<Mode>("intro");
 const [mode,setMode]=useState<Mode>("intro");
 const [result,setResult]=useState<Result|null>(null);
 const [round,setRound]=useState(0);
 const [clean,setClean]=useState(0);
 const [imageFailed,setImageFailed]=useState(false);
 const [reduced,setReduced]=useState(false);
 const [supported,setSupported]=useState(true);

 function finish(value:Result){
  if(phase.current!=="pitch")return;
  phase.current="result";
  const active=animation.current;animation.current=null;
  active?.cancel();
  if(value.kind==="contact")setClean(n=>n+1);
  setResult(value);setMode("result");
 }

 useEffect(()=>{
  const preference=window.matchMedia("(prefers-reduced-motion: reduce)");
  const sync=()=>setReduced(preference.matches);
  sync();preference.addEventListener("change",sync);
  setSupported(typeof Element.prototype.animate==="function");
  const interrupt=()=>{
   if(phase.current!=="pitch")return;
   phase.current="result";
   const active=animation.current;animation.current=null;active?.cancel();
   setResult({kind:"interrupted",delta:null});setMode("result");
  };
  const hide=()=>{if(document.hidden)interrupt();};
  const observer=typeof IntersectionObserver==="function"?new IntersectionObserver(entries=>{
   if(entries.some(e=>!e.isIntersecting||e.intersectionRatio<.15))interrupt();
  },{threshold:[0,.15]}):null;
  if(stage.current)observer?.observe(stage.current);
  document.addEventListener("visibilitychange",hide);
  preference.addEventListener("change",interrupt);
  return()=>{phase.current="intro";animation.current?.cancel();animation.current=null;observer?.disconnect();document.removeEventListener("visibilitychange",hide);preference.removeEventListener("change",sync);preference.removeEventListener("change",interrupt);};
 },[]);

 function play(){
  const node=ball.current;if(!node||!supported||typeof node.animate!=="function")return;
  animation.current?.cancel();
  const p=pitchPlan(attempt.current++);plan.current=p;
  setRound(attempt.current);setResult(null);
  phase.current="pitch";setMode("pitch");
  const release=p.release/p.total,contact=p.contact/p.total,near=(p.contact-CONTACT_WINDOW_MS)/p.total;
  const frames=reduced?[
   {offset:0,opacity:0},{offset:release,opacity:.16},{offset:near,opacity:.16},
   {offset:contact,opacity:1},{offset:(p.contact+CONTACT_WINDOW_MS)/p.total,opacity:1},{offset:1,opacity:0}
  ]:[
   {offset:0,transform:"translate(-50%,-50%) translateY(-110px) scale(.075)",opacity:0},
   {offset:release,transform:"translate(-50%,-50%) translateY(-110px) scale(.075)",opacity:1,easing:"cubic-bezier(.55,.05,.85,.45)"},
   {offset:contact,transform:"translate(-50%,-50%) scale(1)",opacity:1,easing:"ease-in"},
   {offset:1,transform:"translate(-50%,-50%) translateY(80px) scale(1.9)",opacity:0}
  ];
  try{
   const a=node.animate(frames,{duration:p.total,fill:"both",easing:"linear"});animation.current=a;
   a.finished.then(()=>{if(animation.current===a)finish({kind:"taken",delta:null});},()=>{});
  }catch{finish({kind:"interrupted",delta:null});}
 }

 function action(){
  if(phase.current!=="pitch"){play();return;}
  const t=animation.current?.currentTime;
  if(typeof t!=="number")return;
  finish(swingResult(t,plan.current.contact));
 }
 const label=mode==="intro"?"Step into the box":mode==="pitch"?"Swing":result?.kind==="interrupted"?"Try again":"Next pitch";
 const title=result?.kind==="contact"?"Solid contact.":result?.kind==="early"?"Too early.":result?.kind==="late"?"Too late.":result?.kind==="taken"?"Pitch taken.":"Pitch interrupted.";
 return <CaseSection id="opening-pitch" className={`case-hero ${styles.hero}`} labelledBy="case-title">
  <div ref={stage} className={styles.stage} data-derby-plate="at-bat-01" data-mode={mode} data-result={result?.kind||"none"} data-reduced={reduced}>
   <div ref={field} className={styles.field} aria-hidden="true"><img src={FIELD} alt="" width={3840} height={2560} fetchPriority="high" decoding="async" referrerPolicy="no-referrer" onError={e=>{e.currentTarget.hidden=true;}}/></div>
   <div className={styles.shade} aria-hidden="true"/>
   <header className={styles.top}><span>02 / Home Run Derby</span><span>ANATOMY OF A GAME</span></header>
   <div className={styles.titleBlock}>
    <p className={styles.eyebrow}>A browser game by Stefan Saladino</p>
    <div className={`case-title ${styles.title}`}><h1 id="case-title"><span className="case-title-line case-title-base">{data.title}</span>{" "}<span className="case-title-line case-title-accent">{data.accent}</span></h1></div>
    <p className={styles.tagline}>It all comes down to the swing.</p>
   </div>
   <div className={styles.scoreboard} aria-hidden={mode==="intro"}>
    <span><small>PITCH</small><strong>{String(round).padStart(2,"0")}</strong></span>
    <span><small>ON TIME</small><strong>{String(clean).padStart(2,"0")}</strong></span>
   </div>
   <div className={styles.zone} aria-hidden="true"><span>CONTACT WINDOW</span></div>
   <div ref={ball} className={styles.ball} aria-hidden="true">
    {imageFailed?<span className={styles.marker}/>:<img src={BALL} width={500} height={484} alt="" decoding="async" referrerPolicy="no-referrer" onError={()=>setImageFailed(true)}/>}
   </div>
   <div className={styles.result} role="status" aria-live="polite">
    {mode==="result"&&result&&<>
     <p className={styles.resultLabel}>Your swing / Timing exhibit</p>
     <h2>{title}</h2>
     {result.delta!==null&&<><p className={styles.delta}>{Math.abs(result.delta)}<small> ms {result.delta<0?"early":result.delta>0?"late":"off target"}</small></p>
      <div className={styles.meter} aria-hidden="true"><div className={styles.meterWindow}/><i style={{left:meterPosition(result.delta)+"%"}}/></div>
      <div className={styles.meterLabels}><span>EARLY</span><span>CONTACT</span><span>LATE</span></div></>}
     {result.delta===null&&<p>{result.kind==="taken"?"No swing was recorded.":"The pitch stopped when the view or motion preference changed."}</p>}
    </>}
   </div>
   <div className={styles.bottom}>
    <div className={styles.instructions}>
     <p>{mode==="intro"?"One pitch. One decision.":mode==="pitch"?"Watch the ball.":result?.kind==="contact"?"Now imagine what happens after contact.":"Every millisecond matters."}</p>
     <span>{mode==="intro"?"Try the timing challenge or continue to the case study.":mode==="pitch"?(reduced?"Swing when the stationary marker lights up.":"Swing when the approaching ball reaches the ring."):"Your input is compared with the target contact time."}</span>
    </div>
    <div className={styles.actions}>
     {supported&&<button className={styles.swing} onClick={action} type="button">{label}</button>}
     <a href="#ball-flight" className={styles.skip}>Follow the flight</a>
    </div>
   </div>
  </div>
  <div className={styles.debrief}>
   <div><p className="section-index">01 / The moment of contact</p><h2>A game begins with a decision.</h2></div>
   <div><p>{data.thesis} The real practice interface reports timing, contact, exit velocity, launch angle and distance. The small timing exhibit above uses your actual input timing; its ±{CONTACT_WINDOW_MS} ms target is an illustrative rule, not a rule taken from the game engine.</p>
   <p className={styles.credit}>Ballpark photograph: <a href="https://commons.wikimedia.org/wiki/File:SunTrust_Park_view_behind_home_plate,_May_2017.jpg" target="_blank" rel="noreferrer">Thomson200, CC0</a>. Baseball photograph: <a href="https://commons.wikimedia.org/wiki/File:Baseball_(crop)_transparent.png" target="_blank" rel="noreferrer">Tage Olsin / transparent derivative by TBloemink</a>, <a href="https://creativecommons.org/licenses/by-sa/2.0/" target="_blank" rel="noreferrer">CC BY-SA 2.0</a>. Photographs displayed with cropping and scaling; original assets linked.</p></div>
  </div>
 </CaseSection>;
}
