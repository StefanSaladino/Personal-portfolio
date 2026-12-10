"use client";
/* eslint-disable @next/next/no-img-element */
import {useEffect,useRef,useState} from "react";
import type {CaseStudyData} from "./CaseStudy";
import {CaseSection} from "./CaseStudyPrimitives";
import {mountCinema} from "../cinema/lifecycle.mjs";
import {derbyOpeningPhase,derbyCamera} from "./derby-opening-phase.mjs";
import DerbyOpeningFilm from "./DerbyOpeningFilm";
import {DerbyCapture} from "./DerbyProductReveal";
import styles from "./DerbyHero.module.css";

const STADIUM="https://upload.wikimedia.org/wikipedia/commons/2/28/VyStar_Ballpark_night.jpg";
const CREDIT="https://commons.wikimedia.org/wiki/File:VyStar_Ballpark_night.jpg";
type Phase="stadium"|"film"|"game";

export default function DerbyHero({data}:{data:Pick<CaseStudyData,"index"|"kicker"|"title"|"accent"|"thesis"|"imageSrc"|"imageAlt">}){
 const track=useRef<HTMLDivElement>(null);
 const stage=useRef<HTMLDivElement>(null);
 const [motion,setMotion]=useState(false);
 const [phase,setPhase]=useState<Phase>("stadium");
 const [visible,setVisible]=useState(false);
 // Reduced-motion, very short viewports and no-JS retain ordinary document flow.
 useEffect(()=>{
  const policy=window.matchMedia("(prefers-reduced-motion: no-preference) and (min-height: 540px)");
  const sync=()=>{setMotion(policy.matches);if(!policy.matches)setPhase("stadium");};
  sync();policy.addEventListener("change",sync);
  return()=>policy.removeEventListener("change",sync);
 },[]);
 useEffect(()=>{
  const t=track.current,s=stage.current;
  if(!motion||!t||!s)return;
  return mountCinema([{track:t,stage:s,inset:()=>72,create(){
   let last:Phase|undefined,paint="";
   setVisible(true);
   return {render({progress}){
    const next=derbyOpeningPhase(progress),camera=derbyCamera(progress);
    const values=[camera.stadiumScale.toFixed(3),camera.titleOpacity.toFixed(3),camera.titleShift.toFixed(1)+"px",camera.gameScale.toFixed(3),camera.gameShift.toFixed(1)+"px"];
    const signature=values.join("|");
    if(signature!==paint){paint=signature;["--stadium-scale","--title-opacity","--title-shift","--game-scale","--game-shift"].forEach((key,i)=>s.style.setProperty(key,values[i]));}
    if(next!==last){last=next;setPhase(next);}
   },dispose(){setVisible(false);["--stadium-scale","--title-opacity","--title-shift","--game-scale","--game-shift"].forEach(key=>s.style.removeProperty(key));}};
  },onError(){setMotion(false);setPhase("stadium");}}]);
 },[motion]);

 return (
  <div ref={track} className={styles.track} id="opening-pitch" data-derby-motion={motion} data-derby-phase={phase}>
   <div ref={stage} className={styles.stage} data-derby-case-hero="r04-10" data-derby-sequence="r04-11r2" data-derby-refinement="r04-12r1">
    <CaseSection className={`case-hero ${styles.arrival}`} labelledBy="case-title">
     <div className={styles.world} aria-hidden="true">
      <img className={styles.stadium} src={STADIUM} width={3080} height={2310} alt="" fetchPriority="high" decoding="async" referrerPolicy="no-referrer" onError={event=>{event.currentTarget.hidden=true;}}/>
     </div>
     <div className={styles.topline}><p className="section-index">Case study / {data.index}</p><span>Anatomy of a game</span></div>
     <div className={styles.copy}>
      <div className={`case-title ${styles.title}`}>
       <p>{data.kicker}</p>
       <h1 id="case-title"><span className="case-title-line case-title-base">{data.title}</span>{" "}<span className="case-title-line case-title-accent">{data.accent}</span></h1>
      </div>
      <p className="case-thesis">{data.thesis}</p>
     </div>
     <div className={styles.footline}><span>01 / Under the floodlights</span><a href={CREDIT} target="_blank" rel="noreferrer">Ballpark photo: Keiteay · CC0</a></div>
    </CaseSection>
    <div className={styles.filmLayer}>
     <DerbyOpeningFilm active={motion&&visible&&phase==="film"} enhanced={motion} stadium={STADIUM}/>
    </div>
    <div className={styles.gameLayer} aria-hidden="true">
     <div className={styles.gameEnvironment} style={{backgroundImage:`url(${data.imageSrc||"/projects/home-run-derby-dashboard.png"})`}}/>
     <div className={styles.gameLabel}><span>03 / Inside the game</span><span>Actual game capture</span></div>
     <div className={styles.gameImage}>
      <DerbyCapture src={data.imageSrc} alt="" mode="wide"/>
      <DerbyCapture src={data.imageSrc} alt="" mode="mobile"/>
     </div>
     <p className={styles.gameCaption}>The practice experience.</p>
    </div>
   </div>
  </div>
 );
}
