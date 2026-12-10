"use client";
/* eslint-disable @next/next/no-img-element */
import {useEffect,useRef} from "react";
import {mountCinema} from "../cinema/lifecycle.mjs";
import {createStyleCache} from "../cinema/render-budget.mjs";
import {collabCaseFrame} from "./collab-case-motion.mjs";
import type {CaseStudyData} from "./CaseStudy";
import {CaseSection} from "./CaseStudyPrimitives";
import deviceStyles from "../CrmScene.module.css";
import styles from "./CollabHero.module.css";

const CAPTURE="/projects/collaborative-pwa-private-blurred.png";

/** R04.18R2: normal-flow editorial opening, followed by a self-contained device scene. */
export default function CollabHero({data}:{data:Pick<CaseStudyData,"index"|"title"|"accent"|"imageSrc">}){
 const src=data.imageSrc||CAPTURE;
 const track=useRef<HTMLDivElement>(null),scene=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  const run=track.current,screen=scene.current;
  if(!run||!screen||window.location.hash)return;
  const policy=window.matchMedia("(prefers-reduced-motion: no-preference) and (min-height:560px) and (min-width:320px)");
  const cache=createStyleCache(screen.style);
  let stop:(()=>void)|undefined,failed=false;
  const reset=()=>{cache.clear();screen.removeAttribute("data-collab-settled");};
  const disable=()=>{stop?.();stop=undefined;run.removeAttribute("data-collab-motion");reset();};
  const sync=()=>{
   if(failed||!policy.matches||!CSS.supports("position","sticky")){disable();return;}
   if(stop)return;
   run.setAttribute("data-collab-motion","pinned");
   stop=mountCinema([{track:run,stage:screen,inset:()=>72,create(){
    let settled:boolean|undefined;
    return {render({progress,layout}){
     const f=collabCaseFrame(progress,layout==="compact");
     cache.set("--case-warm-yaw",f.warmYaw.toFixed(3)+"deg");
     cache.set("--case-cool-yaw",f.coolYaw.toFixed(3)+"deg");
     cache.set("--case-warm-x",f.warmX.toFixed(3)+"%");
     cache.set("--case-cool-x",f.coolX.toFixed(3)+"%");
     cache.set("--case-warm-y",f.warmY.toFixed(3)+"%");
     cache.set("--case-cool-y",f.coolY.toFixed(3)+"%");
     cache.set("--case-warm-tilt",f.warmTilt.toFixed(3)+"deg");
     cache.set("--case-cool-tilt",f.coolTilt.toFixed(3)+"deg");
     cache.set("--case-warm-opacity",f.warmOpacity.toFixed(4));
     cache.set("--case-cool-opacity",f.coolOpacity.toFixed(4));
     cache.set("--case-shared-light",f.light.toFixed(4));
     if(settled!==f.settled){settled=f.settled;screen.setAttribute("data-collab-settled",String(settled));}
    },dispose(){/* Retain the final pose until native scrolling reverses it. */}};
   },onError(){failed=true;run.removeAttribute("data-collab-motion");reset();}}]);
  };
  policy.addEventListener("change",sync);sync();
  return()=>{policy.removeEventListener("change",sync);disable();};
 },[]);
 return <CaseSection className={`case-hero ${styles.hero}`} labelledBy="case-title">
  <div className={styles.intro} data-collab-case-hero="r04-17">
   <header className={styles.edition}><span>Case study / {data.index}</span><span>Real-time product / Mobile-first PWA</span></header>
   <div className={styles.introGrid}>
    <div className={`case-title ${styles.title}`}>
     <h1 id="case-title"><span className="case-title-line case-title-base">{data.title}</span>{" "}<span className="case-title-line case-title-accent">{data.accent}</span></h1>
    </div>
    <div className={styles.copy}>
     <p className={styles.statement}>The space <br/>between us.</p>
     <p className={styles.description}>A place for two people to keep the things they plan, share and remember together, while keeping the things that belong to each person private.</p>
    </div>
   </div>
  </div>
  <div ref={track} className={styles.track} data-collab-case-sequence="r04-18" data-collab-refinement="dedicated-device-scene">
   <div ref={scene} className={styles.scene}>
    <div className={styles.sceneCopy}>
     <p className={styles.label}>01 / The shared space</p>
     <h2>Two people.<br/><em>One shared space.</em></h2>
     <p className={styles.sceneDescription}>Separate devices, the same shared home.</p>
    </div>
    <figure className={styles.product}>
     <div className={styles.productStage}>
      <div className={deviceStyles.deviceSpace+" "+styles.deviceSpace} aria-hidden="true">
       {(["warm","cool"] as const).map(side=>(
        <div className={deviceStyles.devicePosition+" "+(side==="warm"?deviceStyles.deviceWarm:deviceStyles.deviceCool)+" "+styles.devicePosition} key={side} data-device={side}>
         <div className={deviceStyles.deviceBody+" "+styles.deviceBody}>
          <div className={deviceStyles.deviceBack+" "+styles.deviceBack}/>
          <div className={deviceStyles.deviceRail+" "+styles.deviceFace}/>
          <div className={deviceStyles.deviceScreen+" "+styles.deviceFace}>
           <img src={src} width={1013} height={2048} alt="" decoding="async" loading="eager" fetchPriority={side==="warm"?"high":"auto"}/>
          </div>
          <div className={deviceStyles.deviceGlass+" "+styles.deviceFace}/>
          <div className={deviceStyles.deviceButton+" "+styles.deviceFace}/>
         </div>
        </div>
       ))}
      </div>
     </div>
     <figcaption className={styles.caption}>Original shared-home capture on both devices · Private names redacted</figcaption>
    </figure>
   </div>
   <div className={styles.runway} aria-hidden="true"/>
  </div>
  <div className={styles.endnote}><span>Designed for two. Built around ownership and trust.</span><a href="#overview">Explore the project</a></div>
 </CaseSection>;
}
