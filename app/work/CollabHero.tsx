"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef } from "react";
import { mountCinema } from "../cinema/lifecycle.mjs";
import { createStyleCache } from "../cinema/render-budget.mjs";
import { collabCaseFrame, collabFlowProgress } from "./collab-case-motion.mjs";
import type { CaseStudyData } from "./CaseStudy";
import { CaseSection } from "./CaseStudyPrimitives";
import deviceStyles from "../CrmScene.module.css";
import styles from "./CollabHero.module.css";

const CAPTURE="/projects/collaborative-pwa-private-blurred.png";

/** R04.17 — existing approved device frame, not new hardware artwork. */
export default function CollabHero({data}:{data:Pick<CaseStudyData,"index"|"title"|"accent"|"imageSrc">}){
 const src=data.imageSrc||CAPTURE;
 const track=useRef<HTMLDivElement>(null),composition=useRef<HTMLDivElement>(null),productStage=useRef<HTMLDivElement>(null),productTrack=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  const t=track.current,scene=composition.current,product=productStage.current,productRun=productTrack.current;
  const stage=scene?.closest<HTMLElement>(".case-hero");
  if(!t||!scene||!product||!productRun||!stage||window.location.hash)return;
  const reduce=window.matchMedia("(prefers-reduced-motion: reduce)"),compact=window.matchMedia("(max-width:760px), (max-aspect-ratio:4/5), (max-height:550px)");
  const cache=createStyleCache(scene.style);
  let stop:(()=>void)|undefined,mode="",failed=false;
  const reset=()=>{cache.clear();scene.removeAttribute("data-collab-settled");};
  const disable=()=>{stop?.();stop=undefined;mode="";t.removeAttribute("data-collab-motion");reset();};
  const sync=()=>{
   if(failed||reduce.matches){disable();return;}
   // Compact screens pin just the product, not the entire editorial hero.
   const fullFits=!compact.matches&&stage.getBoundingClientRect().height<=window.innerHeight-72+2;
   const productFits=window.innerHeight>=560&&product.getBoundingClientRect().height<=window.innerHeight-100;
   const desired=fullFits?"pinned":productFits?"product":"flow";
   if(stop&&mode===desired)return;
   disable();mode=desired;t.setAttribute("data-collab-motion",mode);
   const run=mode==="product"?productRun:t,screen=mode==="product"?product:stage;
   stop=mountCinema([{track:run,stage:screen,inset:()=>mode==="product"?88:72,create(){
    let settled:boolean|undefined;
    return {render({progress,layout}){
     const rect=product.getBoundingClientRect();
     const p=mode==="flow"?collabFlowProgress(rect.top,rect.height,window.innerHeight):progress;
     const f=collabCaseFrame(p,layout==="compact");
     cache.set("--case-warm-yaw",f.warmYaw.toFixed(3)+"deg");cache.set("--case-cool-yaw",f.coolYaw.toFixed(3)+"deg");
     cache.set("--case-warm-x",f.warmX.toFixed(2)+"px");cache.set("--case-cool-x",f.coolX.toFixed(2)+"px");
     cache.set("--case-warm-y",f.warmY.toFixed(2)+"px");cache.set("--case-cool-y",f.coolY.toFixed(2)+"px");
     cache.set("--case-warm-opacity",f.warmOpacity.toFixed(4));cache.set("--case-cool-opacity",f.coolOpacity.toFixed(4));
     cache.set("--case-shared-light",f.light.toFixed(4));
     if(settled!==f.settled){settled=f.settled;scene.setAttribute("data-collab-settled",String(settled));}
    },dispose(){/* Freeze the last pose offscreen; reset only when motion is disabled. */}};
   },onError(){failed=true;t.removeAttribute("data-collab-motion");reset();}}]);
  };
  reduce.addEventListener("change",sync);compact.addEventListener("change",sync);window.addEventListener("resize",sync,{passive:true});
  const observer=typeof ResizeObserver==="function"?new ResizeObserver(sync):null;observer?.observe(stage);observer?.observe(product);sync();
  return()=>{observer?.disconnect();reduce.removeEventListener("change",sync);compact.removeEventListener("change",sync);window.removeEventListener("resize",sync);disable();};
 },[]);
 return <div ref={track} className={styles.track} data-collab-case-sequence="r04-18" data-collab-refinement="visible-travel"><CaseSection className={`case-hero ${styles.hero}`} labelledBy="case-title">
  <div ref={composition} className={styles.composition} data-collab-case-hero="r04-17">
   <header className={styles.edition}><span>Case study / {data.index}</span><span>Real-time product / Mobile-first PWA</span></header>
   <div className={styles.layout}>
    <div className={styles.copy}>
     <div className={`case-title ${styles.title}`}>
      <h1 id="case-title"><span className="case-title-line case-title-base">{data.title}</span>{" "}<span className="case-title-line case-title-accent">{data.accent}</span></h1>
     </div>
     <p className={styles.statement}>The space<br/>between us.</p>
     <p className={styles.description}>A place for two people to keep the things they plan, share and remember together — while keeping the things that belong to each person private.</p>
    </div>
    <figure className={styles.product}>
     <div ref={productTrack} className={styles.productTrack}>
     <div ref={productStage} className={styles.productStage}>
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
     </div>
     <figcaption className={styles.caption}><span>Original shared-home capture on both devices</span><span>Private names redacted</span></figcaption>
    </figure>
   </div>
   <div className={styles.endnote}><span>Designed for two. Built around ownership and trust.</span><a href="#overview">Explore the project</a></div>
  </div>
 </CaseSection></div>;
}
