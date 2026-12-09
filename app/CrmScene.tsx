"use client";

import { useEffect, useRef } from "react";
import { mountCinema } from "./cinema/lifecycle.mjs";
import { crmFrame } from "./cinema/crm-motion.mjs";
import { bridgeFrame } from "./cinema/bridge-motion.mjs";
import { derbyFrame } from "./cinema/derby-motion.mjs";
import styles from "./CrmScene.module.css";

const PHOTO="/software-media/crm/monolith.webp";
const BASEBALL="https://cdn.stocksnap.io/img-thumbs/960w/baseball-ball_TXQJEEV01S.jpg";
const TOP="112,175 273,126 717,172 581,235";
const LAYERS=[
  {
    "side": "112,175 581,235 717,172 717,196 581,257 112,201",
    "shift": 0
  },
  {
    "side": "112,201 581,260 717,200 717,224 581,288 112,225",
    "shift": 27
  },
  {
    "side": "112,229 581,293 717,229 717,252 581,317 112,253",
    "shift": 55
  },
  {
    "side": "112,257 581,323 717,257 717,280 581,347 112,279",
    "shift": 83
  },
  {
    "side": "112,285 581,352 717,286 717,310 581,378 112,305",
    "shift": 111
  }
];

export default function CrmScene() {
 const track=useRef<HTMLElement>(null);
 const stage=useRef<HTMLDivElement>(null);
 const visual=useRef<HTMLDivElement>(null);
 const photo=useRef<HTMLImageElement>(null);

 useEffect(()=>{
  const root=track.current,screen=stage.current,frame=visual.current,image=photo.current;
  if(!root||!screen||!frame||!image)return;
  const reduce=window.matchMedia("(prefers-reduced-motion: reduce)");
  const short=window.matchMedia("(max-height: 540px) and (orientation: landscape)");
  const plates=Array.from(frame.querySelectorAll<SVGGElement>("[data-crm-layer]"));
  let alive=true,loaded=false,stop:(()=>void)|undefined;
  const reset=()=>{
   for(const name of ["--blend","--crm-zoom","--detail","--exit","--push","--out","--flare","--night","--lamps","--ball","--derby-title","--light-x","--light-y","--approach","--flight-x","--flight-y","--flight-scale","--flight-spin","--flight-title","--bat","--bat-angle","--impact","--flight-lamps","--contact-x","--contact-y"])screen.style.removeProperty(name);
   plates.forEach(plate=>plate.removeAttribute("transform"));
  };
  const sync=()=>{
   if(!alive)return;
   if(!loaded||reduce.matches||short.matches){
    stop?.();stop=undefined;root.removeAttribute("data-motion");reset();return;
   }
   if(stop)return;
   root.setAttribute("data-motion","true");
   stop=mountCinema([{
    track:root,stage:screen,
    create(){
     return {
      render({progress,layout,size}){
       const derby=derbyFrame(progress,layout==="compact");
       const bridge=bridgeFrame(derby.bridge,layout==="compact");
       const state=crmFrame(bridge.crm);
       const width=frame.offsetWidth;
       if(!width)throw new Error("CRM image has no layout");
       const compact=layout==="compact";
       const maxGap=Math.min(compact?30:52,size.cssHeight*(compact ? .046 : .065));
       const spread=state.separation*maxGap*836/width;
       plates.forEach(plate=>{
        const i=Number(plate.dataset.crmLayer);
        plate.setAttribute("transform","translate(0 "+((i-2)*spread).toFixed(3)+")");
       });
       screen.style.setProperty("--blend",String(state.blend));
       screen.style.setProperty("--crm-zoom",String(compact?1+(state.zoom-1)*.5:state.zoom));
       screen.style.setProperty("--detail",String(state.detail));
       screen.style.setProperty("--exit",String(state.exit));
       for(const [key,value] of Object.entries({"--push":bridge.push,"--out":bridge.out,"--flare":bridge.flare,"--night":bridge.night,"--lamps":bridge.lamps,"--ball":bridge.ball,"--derby-title":bridge.title,"--light-x":bridge.lightX+"%","--light-y":bridge.lightY+"%","--approach":bridge.approach}))screen.style.setProperty(key,String(value));
       for(const [key,value] of Object.entries({"--flight-x":derby.x+"%","--flight-y":derby.y+"%","--flight-scale":derby.scale,"--flight-spin":derby.spin+"deg","--flight-title":derby.title,"--bat":derby.bat,"--bat-angle":derby.angle+"deg","--impact":derby.impact,"--flight-lamps":derby.lamps,"--contact-x":derby.contactX+"%","--contact-y":derby.contactY+"%"}))screen.style.setProperty(key,String(value));
      },
      dispose:reset
     };
    }
   }]);
  };
  const ready=()=>{if(alive&&image.naturalWidth>0){loaded=true;sync();}};
  const failure=()=>{loaded=false;sync();root.setAttribute("data-photo-error","true");};
  image.addEventListener("load",ready);image.addEventListener("error",failure);
  if(image.complete){if(image.naturalWidth>0)ready();else failure();}
  reduce.addEventListener("change",sync);short.addEventListener("change",sync);
  return()=>{
   alive=false;stop?.();reset();root.removeAttribute("data-motion");
   image.removeEventListener("load",ready);image.removeEventListener("error",failure);
   reduce.removeEventListener("change",sync);short.removeEventListener("change",sync);
  };
 },[]);

 return (
  <section ref={track} className={styles.track+" study-boomer-automation-crm"} aria-labelledby="crm-scene-title" data-scene="crm" data-revision="r03-07">
   <div ref={stage} className={styles.stage}>
    <div className={styles.visual} ref={visual} aria-hidden="true">
     <img ref={photo} className={styles.assembled} src={PHOTO} width={800} height={450} alt="" decoding="async"/>
     <svg className={styles.exploded} viewBox="0 0 836 470" preserveAspectRatio="none" focusable="false">
      <defs>
       <clipPath id="crm-top-photo"><polygon points={TOP}/></clipPath>
       {LAYERS.map((layer,i)=><clipPath key={i} id={"crm-edge-photo-"+i}><polygon points={layer.side}/></clipPath>)}
      </defs>
      {[4,3,2,1,0].map(i=>(
       <g key={i} data-crm-layer={i}>
        <g transform={"translate(0 "+LAYERS[i].shift+")"} clipPath="url(#crm-top-photo)">
         <image href={PHOTO} width="836" height="470" preserveAspectRatio="none"/>
        </g>
        <g clipPath={"url(#crm-edge-photo-"+i+")"}>
         <image href={PHOTO} width="836" height="470" preserveAspectRatio="none"/>
        </g>
       </g>
      ))}
     </svg>
    </div>
    <div className={styles.derbyWorld} aria-hidden="true">
     <div className={styles.lampBank+" "+styles.lampLeft}>{Array.from({length:6},(_,i)=><i key={i}/>)}</div>
     <div className={styles.lampBank+" "+styles.lampRight}>{Array.from({length:6},(_,i)=><i key={i}/>)}</div>
     <img className={styles.baseball} src={BASEBALL} width={960} height={638} alt="" loading="lazy" decoding="async" referrerPolicy="no-referrer" onError={e=>{e.currentTarget.style.visibility="hidden";}}/>
     <div className={styles.bat} aria-hidden="true">
      <svg viewBox="0 0 640 110" focusable="false">
       <defs>
        <linearGradient id="derby-bat-wood" x1="0" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox">
         <stop offset="0" stopColor="#6d5036"/><stop offset=".12" stopColor="#d7b27a"/><stop offset=".34" stopColor="#a77d4d"/><stop offset=".7" stopColor="#6d492c"/><stop offset="1" stopColor="#2b1c14"/>
        </linearGradient>
        <linearGradient id="derby-bat-grip" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#42413f"/><stop offset=".38" stopColor="#1c1b1a"/><stop offset="1" stopColor="#0a0a09"/></linearGradient>
       </defs>
       <path d="M24 16 Q7 18 5 45 L5 65 Q7 94 24 94 C120 94 199 90 264 79 C332 68 399 60 467 60 L598 60 L598 46 L467 46 C399 46 332 38 264 28 C199 18 120 16 24 16Z" fill="url(#derby-bat-wood)"/>
       <path d="M26 24 C142 23 214 30 305 43 M31 82 C136 83 211 74 280 67 M38 36 Q154 33 243 43" fill="none" stroke="#e4c191" strokeWidth="1.3" opacity=".25"/>
       <path d="M453 45 L606 45 L606 62 L453 62Z" fill="url(#derby-bat-grip)"/>
       {Array.from({length:12},(_,i)=><path key={i} d={"M"+(459+i*12)+" 46 l8 15"} stroke="#82766a" opacity=".25" strokeWidth="1.5"/>)}
       <rect x="602" y="39" width="19" height="29" rx="6" fill="#65472e"/>
      </svg>
     </div>
     <div className={styles.impact} aria-hidden="true"/>
     <div className={styles.derbyHeading}><p className={styles.eyebrow}>Browser game</p><p className={styles.derbyTitle}>Home Run<br/>Derby<span>.</span></p></div>
    </div>
    <div className={styles.matchLight} aria-hidden="true"/>
    <div className={styles.heading}>
     <p className={styles.eyebrow}>Multi-tenant platform</p>
     <h3 id="crm-scene-title">Boomer Automation<br/>CRM<span>.</span></h3>
    </div>
    <div className={styles.details}>
     <p className={styles.description}>A private platform for client relationships, website intelligence and permission-aware workflows.</p>
     <a className={styles.link} href="/work/boomer-automation-crm/" data-analytics-event="case_study_open" data-analytics-label="Boomer Automation CRM">Read case study</a>
    </div>
    <div className={styles.annotation} aria-hidden="true"><span/>Separate organizations. Shared platform.</div>
    <p className={styles.caption}>Conceptual architecture · Private product</p>
   </div>
  </section>
 );
}
