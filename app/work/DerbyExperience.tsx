"use client";
/* eslint-disable @next/next/no-img-element, @next/next/no-html-link-for-pages */
import {useEffect,useRef,useState,type CSSProperties,type ReactNode} from "react";
import type {CaseStudyData} from "./CaseStudy";
import {mountCinema} from "../cinema/lifecycle.mjs";
import {derbyExperienceFrame,derbyDepthFrame} from "./derby-experience-motion.mjs";
import styles from "./DerbyExperience.module.css";

const FIELD="https://upload.wikimedia.org/wikipedia/commons/2/28/VyStar_Ballpark_night.jpg";
const BALL="https://cdn.stocksnap.io/img-thumbs/960w/baseball-ball_TXQJEEV01S.jpg";
const CAPTURE="/projects/home-run-derby-dashboard.png";
const views=[
 {id:"full",label:"Full interface",title:"Everything starts at the plate.",description:"The genuine practice interface brings the selected hitter, session rules and stadium into one place.",box:[0,0,1900,951]},
 {id:"player",label:"The hitter",title:"A player, not just a bat.",description:"The captured session identifies Shohei Ohtani, his handedness and the active practice mode.",box:[430,142,755,250]},
 {id:"practice",label:"The session",title:"Every contact becomes feedback.",description:"Practice exposes timing, contact, exit velocity, launch angle and distance, rather than treating the swing as a single animation.",box:[430,406,748,177]},
 {id:"stadium",label:"The field",title:"The venue is part of the game.",description:"Oracle Park is the selected stadium in this capture. Its field dimensions and calm baseline condition are shown in the interface.",box:[430,603,748,141]}
] as const;
const layers=[
 {name:"React",label:"01 / Application",title:"The player’s world.",copy:"Player selection, practice setup, profiles and tournament navigation belong to the React application.",evidence:"Interface / player and session",view:1},
 {name:"Phaser",label:"02 / Runtime",title:"The game in motion.",copy:"Phaser owns the real-time gameplay environment. It has to coexist with the application rather than behave as an isolated demo.",evidence:"Runtime / gameplay context",view:3},
 {name:"TypeScript",label:"03 / Shared rules",title:"One set of contracts.",copy:"The web, API, shared and game-core packages are organized around common TypeScript contracts, so the game and surrounding application can evolve together.",evidence:"Shared / practice rules",view:2},
 {name:"Persistence",label:"04 / Player state",title:"The next session remembers.",copy:"Player accounts and saved progression extend the experience beyond an individual game. Node.js and Supabase are part of the listed application stack.",evidence:"Account and progression / conceptual layer",view:0}
] as const;

function Crop({src,box,alt}:{src:string;box:readonly number[];alt:string}){
 const [x,y,w,h]=box;
 return <div className={styles.crop} style={{aspectRatio:w+"/"+h}}>
  <img src={src} alt={alt} width={1900} height={951} loading="lazy" decoding="async" style={{width:1900/w*100+"%",left:-x/w*100+"%",top:-y/h*100+"%"}}/>
 </div>;
}
function Picture({src,kind,priority=false}:{src:string;kind:"field"|"macro";priority?:boolean}){
 return <img src={src} alt="" width={kind==="field"?3080:960} height={kind==="field"?2310:638} decoding="async" loading={priority?"eager":"lazy"} fetchPriority={priority?"high":"auto"} referrerPolicy="no-referrer" onError={e=>{e.currentTarget.hidden=true;}}/>;
}
function ChapterNav({children}:{children:ReactNode}){return <nav className={styles.chapterNav} aria-label="Case study chapters">{children}</nav>;}

export default function DerbyExperience({data,nextHref}:{data:CaseStudyData;nextHref:string}){
 const track=useRef<HTMLDivElement>(null),stage=useRef<HTMLDivElement>(null),product=useRef<HTMLElement>(null),architecture=useRef<HTMLElement>(null);
 const [view,setView]=useState(0),[layer,setLayer]=useState(0);
 const src=data.imageSrc||CAPTURE;
 const selected=views[view],system=layers[layer];
 useEffect(()=>{
  const t=track.current,s=stage.current,p=product.current,a=architecture.current;
  if(!t||!s||!p||!a)return;
  const policy=window.matchMedia("(prefers-reduced-motion: no-preference) and (min-height: 600px)");
  let stop:(()=>void)|undefined,failed=false;
  const keys=["--field-scale","--field-y","--field-opacity","--title-opacity","--title-y","--macro-opacity","--macro-scale","--macro-x","--macro-y","--detail-opacity","--detail-y","--exit-shade"];
  const depthKeys=["--depth-scale","--depth-tilt","--depth-y","--depth-opacity"];
  const clear=(node:HTMLElement,names:string[])=>names.forEach(key=>node.style.removeProperty(key));
  const depth=(node:HTMLElement)=>({track:node,stage:node,inset:()=>72,create(){
   // This normal-flow chapter animates on entry using its current viewport position.
   let signature="";
   return {render(){const rect=node.getBoundingClientRect(),height=window.innerHeight;const value=derbyDepthFrame((height-rect.top)/Math.max(1,Math.min(height,rect.height)));const values=[value.scale.toFixed(4),value.tilt.toFixed(2)+"deg",value.y.toFixed(2)+"px",value.opacity.toFixed(4)];const next=values.join("|");if(next!==signature){signature=next;depthKeys.forEach((key,i)=>node.style.setProperty(key,values[i]));}},dispose(){clear(node,depthKeys);}};
  }});
  const disable=()=>{stop?.();stop=undefined;t.removeAttribute("data-motion");clear(s,keys);clear(p,depthKeys);clear(a,depthKeys);};
  const sync=()=>{
   if(failed||!policy.matches){disable();return;}
   if(stop)return;
   // Do not change document geometry on a direct chapter link.
   if(window.location.hash&&window.location.hash!=="#opening-pitch")return;
   t.setAttribute("data-motion","true");
   stop=mountCinema([{track:t,stage:s,inset:()=>72,create(){
    let signature="";
    return {render({progress,layout}){const f=derbyExperienceFrame(progress,layout==="compact");const values=[f.fieldScale.toFixed(4),f.fieldY.toFixed(3)+"%",f.fieldOpacity.toFixed(4),f.titleOpacity.toFixed(4),f.titleY.toFixed(2)+"px",f.macroOpacity.toFixed(4),f.macroScale.toFixed(4),f.macroX.toFixed(3)+"%",f.macroY.toFixed(3)+"%",f.detailOpacity.toFixed(4),f.detailY.toFixed(2)+"px",f.exitShade.toFixed(4)];const next=values.join("|");if(next!==signature){signature=next;keys.forEach((key,i)=>s.style.setProperty(key,values[i]));}},dispose(){clear(s,keys);}};
   },onError(){failed=true;t.removeAttribute("data-motion");clear(s,keys);}},depth(p),depth(a)]);
  };
  policy.addEventListener("change",sync);sync();
  return()=>{policy.removeEventListener("change",sync);disable();};
 },[]);
 return <div className={styles.experience} data-derby-redesign="the-game-within">
  <a className="skip-link" href="#interface">Skip to product exploration</a>
  <div className={styles.mast}><a href="/#software">All software projects</a><span>02 / Creative engineering</span></div>
  <div ref={track} id="opening-pitch" className={styles.track}>
   <div ref={stage} className={styles.stage}>
    <div className={styles.fieldLayer} aria-hidden="true"><Picture src={FIELD} kind="field" priority/></div>
    <div className={styles.macroLayer} aria-hidden="true"><Picture src={BALL} kind="macro"/></div>
    <div className={styles.vignette} aria-hidden="true"/>
    <header className={styles.arrival}>
     <p className={styles.eyebrow}>HOME RUN DERBY / ANATOMY OF A GAME</p>
     <div className={`case-title ${styles.title}`}><h1 id="case-title"><span className="case-title-line case-title-base">{data.title}</span>{" "}<span className="case-title-line case-title-accent">{data.accent}</span></h1></div>
     <p className={styles.line}>Between the pitch<br/>and the roar.</p>
     <p className={styles.subline}>A browser baseball game, built from the ground up.</p>
    </header>
    <div className={styles.macroCopy}>
     <p className={styles.eyebrow}>01 / THE ANATOMY OF CONTACT</p>
     <h2>Everything<br/>changes<br/>in an instant.</h2>
     <p>Timing. Contact. Flight. A moment on the field becomes a chain of decisions in software.</p>
     <div className={styles.macroLabels}><span>THE INPUT</span><span>THE CONTACT</span><span>THE RESULT</span></div>
    </div>
    <div className={styles.stageFooter}><span>SCROLL TO EXPLORE THE GAME</span><span>01 / THE MOMENT</span></div>
   </div>
  </div>
  <div className={styles.credits}><a href="https://commons.wikimedia.org/wiki/File:VyStar_Ballpark_night.jpg" target="_blank" rel="noreferrer">Ballpark: Keiteay / CC0</a><a href="https://stocksnap.io/photo/baseball-ball-TXQJEEV01S" target="_blank" rel="noreferrer">Baseball: StockSnap / CC0</a></div>
  <section ref={product} id="interface" className={styles.product} aria-labelledby="interface-heading">
   <div className={styles.productIntro}><p className={styles.eyebrow}>02 / INSIDE THE GAME</p><h2 id="interface-heading">The field<br/>becomes software.</h2><p>Explore the original practice interface. Select a detail to bring it into focus.</p></div>
   <div className={styles.productWorld}>
    <div className={styles.captureBackdrop} aria-hidden="true"><img src={src} alt="" width={1900} height={951} loading="lazy" decoding="async"/></div>
    <div className={styles.screenPlane}>
     <div className={styles.screenHeader}><span>ORIGINAL PRODUCT CAPTURE</span><span>1900 × 951</span></div>
     <div className={styles.capture} data-view={selected.id}>
      <div className={styles.captureWide} style={{"--zoom":1900/selected.box[2],"--left":-selected.box[0]/1900*100+"%","--top":-selected.box[1]/951*100+"%"} as CSSProperties}>
       <img src={src} width={1900} height={951} alt={data.imageAlt||"Home Run Derby practice interface"} loading="lazy" decoding="async"/>
      </div>
      {view===0&&<div className={styles.hotspots}>{views.slice(1).map((v,i)=><button key={v.id} type="button" aria-label={"Inspect "+v.label.toLowerCase()} style={{left:(v.box[0]+v.box[2])/1900*100+"%",top:(v.box[1]+v.box[3]/2)/951*100+"%"}} onClick={()=>setView(i+1)}><span>{String(i+1).padStart(2,"0")}</span><strong>{v.label}</strong></button>)}</div>}
      <div className={styles.captureCompact}><Crop src={src} box={view===0?[405,123,812,808]:selected.box} alt={"Original capture / "+selected.label}/></div>
     </div>
     <div className={styles.viewNav} role="group" aria-label="Explore the actual practice interface">{views.map((v,i)=><button key={v.id} type="button" aria-pressed={view===i} onClick={()=>setView(i)}>{v.label}</button>)}</div>
    </div>
    <div className={styles.focusNote} aria-live="polite"><p className={styles.eyebrow}>FOCUS / {selected.label}</p><h3>{selected.title}</h3><p>{selected.description}</p><a href={src} target="_blank" rel="noreferrer">View original capture</a></div>
   </div>
   <p className={styles.evidence}>Original interface, not a live game. Close-ups are taken from the same unaltered capture.</p>
  </section>
  <ChapterNav><a href="#opening-pitch">The moment</a><a href="#interface">Inside the game</a><a href="#architecture">The system</a><a href="#engineering">Development</a><a href="#project-notes">Beyond practice</a></ChapterNav>
  <section ref={architecture} id="architecture" className={styles.architecture} aria-labelledby="architecture-heading">
   <div className={styles.archIntro}><p className={styles.eyebrow}>03 / TWO INTERFACES, ONE GAME</p><h2 id="architecture-heading">Look beneath<br/>the surface.</h2><p>Explore the responsibilities that hold a real-time game and a conventional application together.</p></div>
   <div className={styles.archWorld}>
    <div className={styles.layerSpace} aria-label="Conceptual software layers" role="group">
     {layers.map((l,i)=><button type="button" key={l.name} className={styles.layer} style={{"--index":i,"--offset":i-layer} as CSSProperties} aria-pressed={i===layer} onClick={()=>setLayer(i)}><span>{l.label}</span><strong>{l.name}</strong><span>{i===layer?"Selected":"Inspect layer"}</span></button>)}
    </div>
    <div className={styles.layerReadout} aria-live="polite">
     <p className={styles.eyebrow}>{system.label}</p><h3>{system.title}</h3><p>{system.copy}</p>
     <div className={styles.layerEvidence}><Crop src={src} box={views[system.view].box} alt={"Related product context: "+system.evidence}/><span>{system.evidence} / Original capture</span></div>
    </div>
   </div>
   <p className={styles.evidence}>Conceptual responsibilities based on the documented project architecture. This is not a runtime trace or a claim about exact internal call order.</p>
  </section>
  <section id="overview" className={styles.overview} aria-labelledby="overview-heading">
   <p className={styles.eyebrow}>04 / THE PROJECT</p><h2 id="overview-heading">Built for the game.<br/>Designed for the player.</h2><p>{data.intro}</p>
   <dl className="case-meta"><div><dt>Role</dt><dd>{data.role}</dd></div><div><dt>Scope</dt><dd>{data.scope}</dd></div><div><dt>Stack</dt><dd>{data.stack.join(" · ")}</dd></div></dl>
  </section>
  <section id="engineering" className={styles.engineering} aria-labelledby="engineering-heading">
   <p className={styles.eyebrow}>05 / ENGINEERING THE EXPERIENCE</p><h2 id="engineering-heading">The work behind<br/>the game.</h2>
   <div className={styles.engineeringStory}>{[{label:"The challenge",title:data.challengeTitle,copy:data.challenge},{label:"The approach",title:data.approachTitle,copy:data.approach},{label:"The foundation",title:data.outcomeTitle,copy:data.outcome}].map((item,i)=><article key={item.label}><span className={styles.inning}>0{i+1}</span><div><p className={styles.eyebrow}>{item.label}</p><h3>{item.title}</h3><p>{item.copy}</p></div></article>)}</div>
  </section>
  <section id="project-notes" className={styles.progression} aria-labelledby="notes-heading">
   <div className={styles.progressPhoto} aria-hidden="true"><Picture src={FIELD} kind="field"/></div>
   <p className={styles.eyebrow}>06 / BEYOND THE INDIVIDUAL GAME</p><h2 id="notes-heading">The last swing<br/>isn't the end.</h2><p>Player accounts, tournaments and saved progression connect one session to the next.</p><p className={styles.progressFacts}>{data.principles.map(p=><span key={p.label}><strong>{p.value}</strong> {p.label}</span>)}</p>
  </section>
  <section className={styles.closing} aria-labelledby="next-heading">
   <div><p className={styles.eyebrow}>NEXT CASE STUDY / 03</p><h2 id="next-heading">From competition<br/>to connection.</h2><a href={nextHref} data-analytics-event="case_study_open" data-analytics-label={data.nextLabel}>{data.nextLabel}</a></div>
   <div className={styles.phoneScene} aria-hidden="true"><div className={styles.phone}><img src="/projects/collaborative-pwa-private-blurred.png" width={1013} height={2048} alt="" loading="lazy" decoding="async"/></div></div>
  </section>
 </div>;
}
