"use client";

import { useEffect, useRef } from "react";
import { mountCinema } from "./cinema/lifecycle.mjs";
import { crmFrame } from "./cinema/crm-motion.mjs";
import { bridgeFrame } from "./cinema/bridge-motion.mjs";
import { derbyFrame, filmWeights } from "./cinema/derby-motion.mjs";
import { revealFrame } from "./cinema/reveal-motion.mjs";
import { collabFrame } from "./cinema/collab-motion.mjs";
import { syncFrame, DEMO_NOTE } from "./cinema/sync-motion.mjs";
import { topFrame } from "./cinema/top-motion.mjs";
import { progressFrame, EXAMPLE_SET, setMetrics } from "./cinema/progress-motion.mjs";
import { createStyleCache, visibleLayers, scopeFor, createPaintCache } from "./cinema/render-budget.mjs";
import { createNativeShot } from "./cinema/native-shot.mjs";
import { displayPose } from "./cinema/phone-display.mjs";
import styles from "./CrmScene.module.css";

const PHOTO="/software-media/crm/monolith-master.webp";
const BASEBALL="https://cdn.stocksnap.io/img-thumbs/960w/baseball-ball_TXQJEEV01S.jpg";
const DERBY_VIDEO="/software-media/derby/swing.mp4";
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

function DerbyProduct({ fallback=false }: {fallback?:boolean}) {
 const titleId=fallback?"derby-static-title":"derby-product-title";
 return (
  <section className={fallback?styles.productFallback:styles.productReveal} aria-labelledby={titleId}>
   <div className={styles.productInner}>
    <header className={styles.productHeader}>
     <div><p className={styles.eyebrow}>Inside the game</p><h3 id={titleId}>Home Run Derby<span>.</span></h3></div>
     <p className={styles.productKicker}>Practice setup · Oracle Park</p>
    </header>
    <figure className={styles.productFigure}>
     <div className={styles.productCapture}>
      <img src="/projects/home-run-derby-dashboard.png" width={1900} height={951} alt="Actual Home Run Derby practice setup showing the selected player, practice rules, Oracle Park and the Start Practice control." loading={fallback?"lazy":"eager"} decoding="async" fetchPriority="low"/>
     </div>
     <figcaption className={styles.productCaption}><span>Actual product interface</span><span className={styles.cropCaption}>Practice panel detail</span></figcaption>
    </figure>
    <div className={styles.productDetails}>
     <p>React handles the application and player profiles. Phaser runs the game. Shared TypeScript rules keep both in sync.</p>
     <a className={styles.link} href="/work/home-run-derby/" data-analytics-event="case_study_open" data-analytics-label="Home Run Derby" aria-label="Read Home Run Derby case study">Read case study</a>
    </div>
   </div>
  </section>
 );
}

function NoteDemo({side}:{side:"warm"|"cool"}){
 return side==="warm"?(
  <>
   <div className={styles.noteCompose}>
    <div className={styles.noteSheet}>
     <small>For {DEMO_NOTE.recipient}</small>
     <strong>Leave a little note</strong>
     <div className={styles.noteField}><b>Message</b><p>{DEMO_NOTE.message}</p></div>
     <b>How should it arrive?</b>
     <div className={styles.noteOption}>Inbox note</div>
     <div className={styles.noteOptionSelected}>Surprise popup<small>Appears now or the next time the app opens.</small></div>
     <div className={styles.noteSend}>Send note</div>
    </div>
   </div>
   <div className={styles.noteSent}>
    <div className={styles.sentCard}>
     <small>Sent · Surprise</small>
     <p>{DEMO_NOTE.message}</p>
     <div>To {DEMO_NOTE.recipient}</div>
     <small className={styles.pendingNote}>Waiting for next login</small>
     <small className={styles.seenNote}>Seen</small>
    </div>
   </div>
  </>
 ):(
  <div className={styles.noteReceive}>
   <div className={styles.postIt}>
    <span className={styles.noteTape}/><span className={styles.noteFold}/>
    <small>A little note from</small><strong>{DEMO_NOTE.author}</strong>
    <p>{DEMO_NOTE.message}</p>
    <span className={styles.noteKeep}>Keep this with me</span>
   </div>
  </div>
 );
}

function ProgressStory(){
 const metrics=setMetrics(EXAMPLE_SET);
 return <div className={styles.progressStory} aria-label="Illustrative workout-to-progress sequence based on the captured set">
  <div className={styles.progressIntro}>
   <p className={styles.eyebrow}>One set, lasting progress</p>
   <h3>{EXAMPLE_SET.exercise}<span>.</span></h3>
   <p className={styles.progressLoad}>{EXAMPLE_SET.weightKg}<small> kg</small> × {EXAMPLE_SET.reps}</p>
   <p className={styles.progressStageLabel}>Completed set shown in the original capture</p>
  </div>
  <div className={styles.progressHistory}><p className={styles.eyebrow}>Recent lifting</p><p>Set 1 · Working</p><strong>{EXAMPLE_SET.weightKg} kg × {EXAMPLE_SET.reps}</strong><p>Recorded in history after the workout is saved.</p></div>
  <div className={styles.progressMetric}><p className={styles.eyebrow}>Exercise progress</p><strong>{metrics.e1rm?.toFixed(1)} <small>kg</small></strong><p>Epley estimated 1RM · {metrics.volume} kg·reps set volume</p></div>
  <div className={styles.progressCompetition}><p className={styles.eyebrow}>Fair competition</p><p>Completed eligible workouts are evaluated by server-side rules. A single set does not establish a rank or XP award.</p></div>
  <a className={styles.link} href="/work/top-set/" data-analytics-event="case_study_open" data-analytics-label="Top Set" aria-label="Read Top Set case study">Read case study</a>
 </div>;
}

function TopSetCopy({fallback=false}:{fallback?:boolean}){
 return <div className={styles.topCopy}>
  <p className={styles.eyebrow}>Published product · Fitness PWA</p>
  <h3 id={fallback?"top-static-title":"top-scene-title"}>Top Set<span>.</span></h3>
  <p className={styles.topThesis}>The work behind progress.</p>
  <p className={styles.topDescription}>A lifting-first workout tracker built around durable sessions, personal progress and fair competition.</p>
  <a className={styles.link} href="/work/top-set/" data-analytics-event="case_study_open" data-analytics-label="Top Set" aria-label="Read Top Set case study">Read case study</a>
 </div>;
}
function GymBackdrop(){
 return <div className={styles.gymBackdrop} aria-hidden="true">
  <img src="/software-media/top-set/gym.jpg" alt="" decoding="async" loading="lazy" onError={e=>{e.currentTarget.hidden=true;}}/>
 </div>;
}
function TopSetFallback(){
 return <section className={styles.topFallback} aria-labelledby="top-static-title" data-top-set="static">
  <GymBackdrop/>
  <TopSetCopy fallback/>
  <div className={styles.topStaticPhone}><img src="/projects/top-set-active-workout.jpeg" width={1007} height={2047} alt="Actual Top Set active workout screen, with a completed barbell bench press set." loading="lazy" decoding="async"/></div>
  <p className={styles.topCredit}>Actual active-workout capture</p>
 </section>;
}

function CollabProduct({fallback=false}:{fallback?:boolean}){
 const titleId=fallback?"collab-static-title":"collab-scene-title";
 return (
  <section className={fallback?styles.collabFallback:styles.collabWorld} aria-labelledby={titleId} data-collab-stage="r03-10">
   <div className={styles.collabLighting} aria-hidden="true"/>
   {!fallback&&<GymBackdrop/>}
   <div className={styles.collabCopy}>
    <p className={styles.eyebrow}>Real-time product · Mobile-first PWA</p>
    <h3 id={titleId}>Two separate worlds.<br/>One shared space<span>.</span></h3>
    <p className={styles.collabDescription}>Collaborative PWA brings shared plans, places, recipes and notes together while keeping creator-only actions private.</p>
    <p className={styles.syncNarrative}>A surprise note is sent, delivered to its intended recipient in the app, and marked seen. Delivery is scoped to that recipient.</p>
    <a className={styles.link} href="/work/collaborative-pwa/" data-analytics-event="case_study_open" data-analytics-label="Collaborative PWA" aria-label="Read Collaborative PWA case study">Read case study</a>
   </div>
   <div className={styles.deviceSpace} aria-hidden="true">
    {(["warm","cool"] as const).map((side)=>(
     <div className={styles.devicePosition+" "+(side==="warm"?styles.deviceWarm:styles.deviceCool)} key={side} data-device={side}>
      <div className={styles.deviceBody}>
       <div className={styles.deviceBack}/>
       <div className={styles.deviceRail}/>
       <div className={styles.deviceScreen}>
        <img src="/projects/collaborative-pwa-private-blurred.png" width={1013} height={2048} alt="" loading={fallback?"lazy":"eager"} decoding="async" fetchPriority="low"/>
        {!fallback&&<NoteDemo side={side}/>}
        {!fallback&&side==="cool"&&<div className={styles.topScreen}><img src="/projects/top-set-active-workout.jpeg" width={1007} height={2047} alt="" decoding="async" fetchPriority="low"/></div>}
       </div>
       <div className={styles.deviceGlass}/>
       <div className={styles.deviceButton}/>
      </div>
     </div>
    ))}
   </div>
   {!fallback&&<TopSetCopy/>}
   {!fallback&&<ProgressStory/>}
   {!fallback&&<div className={styles.trainingFilm} aria-hidden="true"><video data-training-film src="/software-media/top-set/bench.mp4" muted playsInline preload="none" disablePictureInPicture tabIndex={-1}/><p>Bench press · Training footage</p></div>}
   {!fallback&&<p className={styles.topCredit}>Actual active-workout capture</p>}
   {!fallback&&<div className={styles.syncPulse} aria-hidden="true"><span/></div>}
   <p className={styles.collabCredit}><span className={styles.captureCredit}>Actual shared-home capture · Private names redacted</span>{!fallback&&<span className={styles.demoCredit}>Local demo · Fictional note · No live account</span>}</p>
  </section>
 );
}

export default function CrmScene() {
 const track=useRef<HTMLElement>(null);
 const stage=useRef<HTMLDivElement>(null);
 const visual=useRef<HTMLDivElement>(null);
 const photo=useRef<HTMLImageElement>(null);
 const derbyVideo=useRef<HTMLVideoElement>(null);

 useEffect(()=>{
  const root=track.current,screen=stage.current,frame=visual.current,image=photo.current;
  const clip=derbyVideo.current;
  const training=screen?.querySelector<HTMLVideoElement>("[data-training-film]");
  if(!root||!screen||!frame||!image||!clip)return;
  const reduce=window.matchMedia("(prefers-reduced-motion: reduce)");
  const short=window.matchMedia("(max-height: 540px) and (orientation: landscape)");
  const plates=Array.from(frame.querySelectorAll<SVGGElement>("[data-crm-layer]"));
  const find=(name:string)=>screen.querySelector<HTMLElement>("."+name);
  const scoped={stage:createStyleCache(screen.style),derby:createStyleCache((find(styles.derbyWorld)??screen).style),product:createStyleCache((find(styles.productReveal)??screen).style),collab:createStyleCache((find(styles.collabWorld)??screen).style)};
  const stylesCache={set(key:string,value:string|number){return scoped[scopeFor(key)].set(key,value);},clear(){Object.values(scoped).forEach(cache=>cache.clear());}};
  const paintCache=createPaintCache({assembled:find(styles.assembled),exploded:find(styles.exploded),derby:find(styles.derbyWorld),flare:find(styles.matchLight),film:find(styles.swingFilm),arrival:find(styles.baseball),macro:find(styles.macroBall),gym:find(styles.gymBackdrop),training:find(styles.trainingFilm),warm:find(styles.deviceWarm),product:find(styles.productReveal),collab:find(styles.collabWorld)});
  const warmDevice=find(styles.deviceWarm),coolDevice=find(styles.deviceCool);
  let warmFlat=false,coolFlat=false;
  const flatScreens=(warm:boolean,cool:boolean)=>{
   if(warm!==warmFlat){warmFlat=warm;warmDevice?.toggleAttribute("data-flat-screen",warm);}
   if(cool!==coolFlat){coolFlat=cool;coolDevice?.toggleAttribute("data-flat-screen",cool);}
  };
  let lastSpread:number|undefined;
  let alive=true,loaded=false,stop:(()=>void)|undefined;
  let invalidate:(()=>void)|undefined,requested=false,trainingRequested=false;
  const derbyShot=createNativeShot(clip,()=>invalidate?.());
  const trainingShot=training?createNativeShot(training,()=>invalidate?.()):null;
  const reset=()=>{
   stylesCache.clear();paintCache.clear();flatScreens(false,false);derbyShot.reset();trainingShot?.reset();lastSpread=undefined;
   invalidate=undefined;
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
    onError(){root.removeAttribute("data-motion");},
    create({invalidate:request}){
     invalidate=request;
     return {
      render({progress,layout,size}){
       const workout=progressFrame(progress,layout==="compact");
       const top=topFrame(workout.top,layout==="compact");
       const syncShot=syncFrame(top.sync,layout==="compact");
       const collab=collabFrame(syncShot.collab,layout==="compact");
       const reveal=revealFrame(collab.reveal,layout==="compact");
       const derby=derbyFrame(reveal.derby,layout==="compact");
       const bridge=bridgeFrame(derby.bridge,layout==="compact");
       const state=crmFrame(bridge.crm);
       const compact=layout==="compact";
       const phones=displayPose(collab,top,syncShot,workout,compact);
       flatScreens(phones.warmFlat,phones.coolFlat);
       for(const [key,value] of Object.entries({"--collab-display-warm-yaw":phones.warmYaw+"deg","--collab-display-cool-yaw":phones.coolYaw+"deg","--collab-display-warm-scale":phones.warmScale,"--collab-display-cool-scale":phones.coolScale}))stylesCache.set(key,String(value));
       const width=Math.min(Math.max(1,size.cssWidth)*(compact?1.24:.82),compact?820:1480);
       const maxGap=Math.min(compact?30:52,size.cssHeight*(compact ? .046 : .065));
       const spread=state.separation*maxGap*836/width;
       if(lastSpread!==spread){
        lastSpread=spread;
        plates.forEach(plate=>{
         const i=Number(plate.dataset.crmLayer);
         plate.setAttribute("transform","translate(0 "+((i-2)*spread).toFixed(3)+")");
        });
       }
       stylesCache.set("--blend",String(state.blend));
       stylesCache.set("--crm-zoom",String(compact?1+(state.zoom-1)*.5:state.zoom));
       stylesCache.set("--detail",String(state.detail));
       stylesCache.set("--exit",String(state.exit));
       for(const [key,value] of Object.entries({"--push":bridge.push,"--out":bridge.out,"--flare":bridge.flare,"--night":bridge.night,"--lamps":bridge.lamps,"--ball":bridge.ball,"--derby-title":bridge.title,"--light-x":bridge.lightX+"%","--light-y":bridge.lightY+"%","--approach":bridge.approach}))stylesCache.set(key,String(value));
       if(bridge.cut>.35&&!requested){requested=true;clip.preload="auto";clip.load();}
       if(training&&top.q>.6&&!trainingRequested){trainingRequested=true;training.preload="auto";training.load();}
       // Scroll only controls shot visibility. Video decoding follows its own clock.
       const derbyActive=derby.q>=.13&&derby.q<.92;
       const trainingActive=workout.q>=.04&&workout.q<.43;
       const filmReady=derbyActive&&derbyShot.ready();
       const weights=filmWeights(derby,filmReady);
       const liftOpacity=trainingActive&&trainingShot?.ready()?workout.film:0;
       const layers=visibleLayers({out:bridge.out,blend:state.blend,night:bridge.night,flare:bridge.flare,productRadius:reveal.radius,productSurface:reveal.surface,departure:collab.departure,world:collab.world,film:weights.film,arrival:weights.arrival*bridge.ball,macro:weights.macro,gym:top.gym,training:liftOpacity,topDeparture:top.departure});
       // Keep the video element renderable during startup, even while its opacity is zero.
       layers.film=derbyActive;
       layers.training=trainingActive;
       for(const [key,value] of Object.entries(layers)){stylesCache.set("--paint-"+key,value?"visible":"hidden");paintCache.set(key,value);}
       paintCache.set("product",reveal.visible&&collab.departure<1);
       paintCache.set("collab",collab.visible&&collab.world>0);
       derbyShot.setActive(derbyActive);
       trainingShot?.setActive(trainingActive);
       for(const [key,value] of Object.entries({"--training-film":liftOpacity,"--progress-copy":workout.copy,"--progress-detail":workout.detail,"--progress-history":workout.history,"--progress-metric":workout.metric,"--progress-compete":workout.competition,"--progress-scale":workout.phoneScale,"--progress-phone":workout.phoneDim,"--progress-link":workout.link?"visible":"hidden","--progress-visible":workout.copy>0?"visible":"hidden"}))stylesCache.set(key,String(value));
       for(const [key,value] of Object.entries({"--top-departure":top.departure,"--top-gym":top.gym,"--top-travel":top.travel,"--top-yaw":top.yaw+"deg","--top-screen":top.screen,"--top-copy":top.copy,"--top-link":top.link&&workout.copy<.1?"visible":"hidden","--top-scale":top.scale,"--top-dx":top.dx+"vw","--top-dy":top.dy+"svh","--top-tilt":top.tilt+"deg","--top-visible":top.copy>0?"visible":"hidden"}))stylesCache.set(key,String(value));
       for(const [key,value] of Object.entries({"--sync-compose":syncShot.compose,"--sync-sent":syncShot.sent,"--sync-received":syncShot.received,"--sync-seen":syncShot.seen,"--sync-pulse":syncShot.pulse,"--sync-x":syncShot.x+"%","--sync-y":syncShot.y+"%","--sync-focus":syncShot.focus,"--sync-caption":syncShot.caption,"--sync-sender":syncShot.senderLight,"--sync-recipient":syncShot.recipientLight}))stylesCache.set(key,String(value));
       for(const [key,value] of Object.entries({"--derby-departure":collab.departure,"--collab-world":collab.world,"--collab-visible":collab.visible?"visible":"hidden","--collab-left":collab.left,"--collab-right":collab.right,"--collab-left-yaw":collab.leftYaw+"deg","--collab-right-yaw":collab.rightYaw+"deg","--collab-left-x":collab.leftX+"vw","--collab-right-x":collab.rightX+"vw","--collab-left-light":collab.leftLight,"--collab-right-light":collab.rightLight,"--collab-copy":collab.copy,"--collab-link":collab.link&&top.departure<.15?"visible":"hidden"}))stylesCache.set(key,String(value));
       for(const [key,value] of Object.entries({"--product-radius":reveal.radius+"vmax","--product-surface":reveal.surface,"--product-capture":reveal.capture,"--product-copy":reveal.copy,"--product-scale":reveal.scale,"--product-visibility":reveal.visible&&collab.departure<1?"visible":"hidden","--product-link":reveal.link&&collab.departure<.20?"visible":"hidden"}))stylesCache.set(key,String(value));
       for(const [key,value] of Object.entries({"--arrival":weights.arrival,"--film-opacity":weights.film,"--macro-opacity":weights.macro,"--macro-scale":derby.macroScale,"--flight-title":filmReady?derby.title:1-derby.macro}))stylesCache.set(key,String(value));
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
   derbyShot.dispose();trainingShot?.dispose();
  };
 },[]);

 return (
  <section ref={track} className={styles.track+" study-boomer-automation-crm"} aria-labelledby="crm-scene-title" data-scene="crm" data-revision="r03-12-native-image-detail">
   <div ref={stage} className={styles.stage}>
    <div className={styles.visual} ref={visual} aria-hidden="true">
     <img ref={photo} className={styles.assembled} src={PHOTO} width={1672} height={940} alt="" decoding="async"/>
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
     <div className={styles.swingFilm} aria-hidden="true">
      <video ref={derbyVideo} className={styles.swingVideo} src={DERBY_VIDEO} muted playsInline preload="none" disablePictureInPicture tabIndex={-1}/>
     </div>
     <img className={styles.macroBall} src={BASEBALL} width={960} height={638} alt="" loading="lazy" decoding="async" referrerPolicy="no-referrer" onError={e=>{e.currentTarget.style.visibility="hidden";}}/>
     <div className={styles.derbyHeading}><p className={styles.eyebrow}>Browser game</p><p className={styles.derbyTitle}>Home Run<br/>Derby<span>.</span></p></div>
    </div>
    <div className={styles.matchLight} aria-hidden="true"/>
    <DerbyProduct/>
    <CollabProduct/>
    <div className={styles.heading}>
     <p className={styles.eyebrow}>Multi-tenant platform</p>
     <h3 id="crm-scene-title">Boomer Automation<br/>CRM<span>.</span></h3>
    </div>
    <div className={styles.details}>
     <p className={styles.description}>A private platform for client relationships, website intelligence and permission-aware workflows.</p>
     <a className={styles.link} href="/work/boomer-automation-crm/" data-analytics-event="case_study_open" data-analytics-label="Boomer Automation CRM" aria-label="Read Boomer Automation CRM case study">Read case study</a>
    </div>
    <div className={styles.annotation} aria-hidden="true"><span/>Separate organizations. Shared platform.</div>
    <p className={styles.caption}>Conceptual architecture · Private product</p>
   </div>
   <DerbyProduct fallback/>
   <CollabProduct fallback/>
   <TopSetFallback/>
  </section>
 );
}
