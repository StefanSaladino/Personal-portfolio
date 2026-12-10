"use client";
/* eslint-disable @next/next/no-img-element, @next/next/no-html-link-for-pages */
import {useEffect,useRef,useState,type CSSProperties} from "react";
import type {CaseStudyData} from "./CaseStudy";
import {mountCinema} from "../cinema/lifecycle.mjs";
import {diamondPose,coverFrame,diamondTravel,diamondChapter,diamondHandoff} from "./derby-experience-motion.mjs";
import styles from "./DerbyExperience.module.css";
import deviceStyles from "../CrmScene.module.css";

const AERIAL="https://upload.wikimedia.org/wikipedia/commons/6/66/Rogers_Centre%2C_Toronto%2C_Canada_-_Toronto_Blue_Jays_stadium.jpg";
const AERIAL_SMALL="https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Rogers_Centre%2C_Toronto%2C_Canada_-_Toronto_Blue_Jays_stadium.jpg/1280px-Rogers_Centre%2C_Toronto%2C_Canada_-_Toronto_Blue_Jays_stadium.jpg";
const FIELD="https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Interior_of_Rogers_Centre_%28Roof_Open%29_2024.jpg/3840px-Interior_of_Rogers_Centre_%28Roof_Open%29_2024.jpg";
const CAPTURE="/projects/home-run-derby-dashboard.png";
const bases=[
 {id:"opening-pitch",name:"Home",detail:"The arrival"},
 {id:"interface",name:"First",detail:"The experience"},
 {id:"architecture",name:"Second",detail:"The engine"},
 {id:"engineering",name:"Third",detail:"The field"},
 {id:"project-notes",name:"Home again",detail:"The next game"}
] as const;
const views=[
 {name:"Practice",box:[405,123,812,808],detail:"The original practice setup connects the hitter, session rules and selected venue."},
 {name:"Hitter",box:[430,142,755,250],detail:"Shohei Ohtani is selected in the captured session; handedness and player identity establish the context."},
 {name:"Rules",box:[430,406,748,177],detail:"Unlimited practice exposes timing, contact, exit velocity, launch angle and distance."},
 {name:"Venue",box:[430,603,748,141],detail:"Oracle Park is selected in this game capture, with its field dimensions and calm baseline condition."}
] as const;
const layers=[
 {name:"React",tag:"01 / Interface",title:"The player’s world",detail:"Player selection, practice setup, profiles and tournament navigation are part of the React application."},
 {name:"Phaser",tag:"02 / Runtime",title:"The live game",detail:"The Phaser runtime handles real-time gameplay and sits within the larger application experience."},
 {name:"Game core",tag:"03 / Shared rules",title:"One common language",detail:"Shared TypeScript contracts and the game-core package help keep the web application and API aligned."},
 {name:"Persistence",tag:"04 / Player state",title:"A game that remembers",detail:"Player accounts and saved progression extend the experience beyond an individual session. Node.js and Supabase are part of the documented stack."}
] as const;
function Crop({src,box,alt}:{src:string;box:readonly number[];alt:string}){
 const [x,y,w,h]=box;
 return <div className={styles.crop} style={{aspectRatio:w+"/"+h}}><img src={src} alt={alt} width={1900} height={951} loading="lazy" decoding="async" style={{width:1900/w*100+"%",left:-x/w*100+"%",top:-y/h*100+"%"}}/></div>;
}
function Stamp({children}:{children:string}){return <span className={styles.stamp}>{children}</span>;}

export default function DerbyExperience({data,nextHref}:{data:CaseStudyData;nextHref:string}){
 const course=useRef<HTMLDivElement>(null),stage=useRef<HTMLDivElement>(null),route=useRef<HTMLDivElement>(null),closing=useRef<HTMLElement>(null);
 const [active,setActive]=useState(0),[view,setView]=useState(0),[layer,setLayer]=useState(1);
 const [aerialFailed,setAerialFailed]=useState(false),[fieldFailed,setFieldFailed]=useState(false);
 const src=data.imageSrc||CAPTURE;
 const current=views[view],selected=layers[layer];
 useEffect(()=>{
  const t=course.current,s=stage.current,r=route.current,end=closing.current;if(!t||!s||!r||!end)return;
  const anchors=bases.map(b=>r.querySelector<HTMLElement>("#"+b.id));
  if(anchors.some(a=>!a))return;
  const policy=window.matchMedia("(prefers-reduced-motion: no-preference) and (min-height: 560px)");
  let stop:(()=>void)|undefined,failed=false;
  const nav=r.querySelector<HTMLElement>("nav");
  const focusLine=()=>72+(nav?.getBoundingClientRect().height??62)+2;
  const chapter=()=>diamondChapter(anchors.map(a=>a!.getBoundingClientRect().top),focusLine());
  const updateChapter=()=>setActive(chapter());
  let navFrame:number|null=null;
  const scheduleChapter=()=>{if(navFrame===null)navFrame=window.requestAnimationFrame(()=>{navFrame=null;updateChapter();});};
  window.addEventListener("scroll",scheduleChapter,{passive:true});
  window.addEventListener("resize",scheduleChapter,{passive:true});
  const routeObserver=typeof ResizeObserver==="function"?new ResizeObserver(scheduleChapter):null;
  routeObserver?.observe(r);updateChapter();
  const keys=["--photo-width","--photo-height","--photo-left","--photo-top","--photo-scale","--aerial","--arrival-scale"];
  const clear=()=>keys.forEach(key=>s.style.removeProperty(key));
  const handoffKeys=["--handoff-field","--handoff-paper","--handoff-left","--handoff-right","--handoff-copy"];
  const clearHandoff=()=>{handoffKeys.forEach(key=>end.style.removeProperty(key));end.removeAttribute("data-handoff-motion");};
  const disable=()=>{stop?.();stop=undefined;t.removeAttribute("data-motion");clear();clearHandoff();};
  const sync=()=>{
   if(failed||!policy.matches){disable();return;}
   if(stop)return;
   t.setAttribute("data-motion","true");
   stop=mountCinema([{track:t,stage:s,inset:()=>72,create(){
    let prior="",dimensions="";
    return {render({size,layout}){
     const p=diamondTravel(anchors.map(a=>a!.getBoundingClientRect().top),focusLine(),size.cssHeight);
     const pose=diamondPose(p,layout==="compact"),f=coverFrame(size.cssWidth,size.cssHeight,pose);
     // Keep image layout dimensions stable throughout scrolling. Only transforms/opacity change.
     const baseWidth=(f.width/pose.zoom).toFixed(3)+"px",baseHeight=(f.height/pose.zoom).toFixed(3)+"px";
     const dim=baseWidth+"|"+baseHeight;if(dim!==dimensions){dimensions=dim;s.style.setProperty(keys[0],baseWidth);s.style.setProperty(keys[1],baseHeight);}
     const values=[f.left.toFixed(2)+"px",f.top.toFixed(2)+"px",pose.zoom.toFixed(4),pose.aerial.toFixed(4),(1+.12*Math.min(p,1)).toFixed(4)];
     const key=values.join("|");if(key!==prior){prior=key;keys.slice(2).forEach((name,i)=>s.style.setProperty(name,values[i]));}
    },dispose(){/* Freeze the last photographic frame when the next scene takes over. */}};
   },onError(){failed=true;t.removeAttribute("data-motion");clear();}},{
    track:end,stage:end,inset:()=>72,create(){
     let prior="";
     return {render({size}){
      const rect=end.getBoundingClientRect();
      const p=(window.innerHeight-rect.top)/Math.max(1,Math.min(window.innerHeight-72,size.cssHeight));
      const frame=diamondHandoff(p),values=[frame.field,frame.paper,frame.left,frame.right,frame.copy].map(v=>v.toFixed(4));
      const key=values.join("|");if(key!==prior){prior=key;handoffKeys.forEach((name,i)=>end.style.setProperty(name,values[i]));}
      end.setAttribute("data-handoff-motion","true");
     },dispose(){/* Preserve the visible handoff pose until the scene is entered again. */}};
    },onError:clearHandoff
   }]);
  };
  policy.addEventListener("change",sync);sync();
  return()=>{policy.removeEventListener("change",sync);window.removeEventListener("scroll",scheduleChapter);window.removeEventListener("resize",scheduleChapter);if(navFrame!==null)window.cancelAnimationFrame(navFrame);routeObserver?.disconnect();disable();};
 },[]);
 return <div className={styles.experience} data-derby-redesign="between-the-lines">
  <a className="skip-link" href="#interface">Skip to the experience</a>
  <div className={styles.mast}><a href="/#software">All software projects</a><span>02 / Portfolio / Creative engineering</span></div>
  <div ref={course} className={styles.course}>
   <div ref={stage} className={styles.stage} data-aerial-failed={aerialFailed} data-field-failed={fieldFailed} aria-hidden="true">
    <img className={styles.fieldPhoto} src={FIELD} width={3840} height={2161} alt="" decoding="async" loading="eager" fetchPriority="low" referrerPolicy="no-referrer" onError={()=>setFieldFailed(true)} hidden={fieldFailed}/>
    <img className={styles.aerialPhoto} src={AERIAL_SMALL} srcSet={AERIAL_SMALL+" 1280w, "+AERIAL+" 2992w"} sizes="100vw" width={2992} height={2000} alt="" fetchPriority="high" decoding="async" referrerPolicy="no-referrer" onError={()=>setAerialFailed(true)} hidden={aerialFailed}/>
    <div className={styles.photoShade}/>
   </div>
   <div ref={route} className={styles.route}>
    <nav className={styles.scoreNav} aria-label="Case study chapters">
     <span className={styles.navTitle}>THE SCOREBOOK</span>
     {bases.map((b,i)=><a key={b.id} href={"#"+b.id} aria-current={active===i?"location":undefined} data-visited={i<active} onClick={()=>setActive(i)}><i aria-hidden="true"/><span>{b.name}</span><small>{b.detail}</small></a>)}
    </nav>
    <section id="opening-pitch" className={`${styles.leg} ${styles.arrival}`} aria-labelledby="case-title">
     <div className={styles.arrivalInner}>
      <p className={styles.kicker}>Home plate / 01</p>
      <div className={`case-title ${styles.title}`}><h1 id="case-title"><span className="case-title-line case-title-base">{data.title}</span>{" "}<span className="case-title-line case-title-accent">{data.accent}</span></h1></div>
      <div className={styles.heroFooter}><span>Between the lines</span><p>A case study in the design and engineering of a browser baseball game.</p></div>
      <a className={styles.begin} href="#interface">Take the field</a>
     </div>
     <div className={styles.photoCaption}>Rogers Centre / Toronto, Ontario</div>
    </section>
    <section id="interface" className={`${styles.leg} ${styles.first}`} aria-labelledby="interface-heading">
     <div className={styles.location}><Stamp>1B</Stamp><span>First base / The experience</span></div>
     <article className={styles.leaf} data-base="first">
      <header className={styles.leafHead}><p className={styles.kicker}>First base / Player experience</p><span>HRD / 01</span></header>
      <h2 id="interface-heading">From the field<br/>to the interface.</h2>
      <p className={styles.lead}>The game begins before the first pitch. Every session starts with a hitter, a set of rules and a ballpark.</p>
      <div className={styles.indexTabs} role="group" aria-label="Inspect original interface details">{views.map((v,i)=><button key={v.name} type="button" aria-pressed={view===i} onClick={()=>setView(i)}>{v.name}</button>)}</div>
      <figure className={styles.capture}>
       {view===0?<><div className={styles.originalWide}><img src={src} width={1900} height={951} alt={data.imageAlt||"Original practice interface"} loading="lazy" decoding="async"/></div><div className={styles.originalCompact}><Crop src={src} box={current.box} alt="Original practice setup close-up"/></div></>:<Crop key={current.name} src={src} box={current.box} alt={"Original interface / "+current.name}/>}
       <figcaption><span>Practice interface / {current.name}</span><a href={src} target="_blank" rel="noreferrer">Original capture</a></figcaption>
      </figure>
      <p className={styles.note} aria-live="polite">{current.detail}</p>
      <div className={styles.leafFoot}><span>React / Phaser / TypeScript</span><span>Field notes 01</span></div>
     </article>
    </section>
    <section id="architecture" className={`${styles.leg} ${styles.second}`} aria-labelledby="architecture-heading">
     <div className={styles.location}><Stamp>2B</Stamp><span>Second base / The engine</span></div>
     <article className={styles.leaf} data-base="second">
      <header className={styles.leafHead}><p className={styles.kicker}>Second base / System design</p><span>HRD / 02</span></header>
      <h2 id="architecture-heading">Inside the build.</h2>
      <p className={styles.lead}>A conventional web application and a real-time game must behave like one product.</p>
      <div className={styles.book}>
       <div className={styles.pageStack} role="group" aria-label="Inspect software responsibilities">
        {layers.map((l,i)=><button key={l.name} type="button" className={styles.sheet} aria-pressed={layer===i} style={{"--order":i,"--relative":i-layer} as CSSProperties} onClick={()=>setLayer(i)}><span>{l.tag}</span><strong>{l.name}</strong><span className={styles.sheetIndex} aria-hidden="true">{String(i+1).padStart(2,"0")}</span></button>)}
       </div>
       <div className={styles.annotation} aria-live="polite"><div className={styles.annotationRule} aria-hidden="true"/><p className={styles.kicker}>{selected.tag}</p><h3>{selected.title}</h3><p>{selected.detail}</p></div>
      </div>
      <p className={styles.disclaimer}>Conceptual responsibilities based on the documented project architecture; not a runtime trace.</p>
      <div className={styles.leafFoot}><span>Web / API / Shared / Game core</span><span>Field notes 02</span></div>
     </article>
    </section>
    <section id="engineering" className={`${styles.leg} ${styles.third}`} aria-labelledby="engineering-heading">
     <span id="ball-flight" className={styles.anchor}/>
     <div className={styles.location}><Stamp>3B</Stamp><span>Third base / The field</span></div>
     <article className={styles.leaf} data-base="third">
      <header className={styles.leafHead}><p className={styles.kicker}>Third base / Baseball context</p><span>HRD / 03</span></header>
      <h2 id="engineering-heading">Every park<br/>plays differently.</h2>
      <p className={styles.lead}>Stadium behaviour, ball flight, contact and progression are part of the same engineering challenge.</p>
      <figure className={styles.venue}><Crop src={src} box={views[3].box} alt="Oracle Park stadium settings in original game capture"/><figcaption>Oracle Park / Original practice capture</figcaption></figure>
      <div className={styles.fieldNotes}>
       <article><p className={styles.kicker}>The challenge</p><h3>{data.challengeTitle}</h3><p>{data.challenge}</p></article>
       <article><p className={styles.kicker}>The approach</p><h3>{data.approachTitle}</h3><p>{data.approach}</p></article>
      </div>
      <div className={styles.leafFoot}><span>Stadiums / Game rules</span><span>Field notes 03</span></div>
     </article>
    </section>
    <section id="project-notes" className={`${styles.leg} ${styles.returnLeg}`} aria-labelledby="notes-heading">
     <div className={styles.location}><Stamp>H</Stamp><span>Home again / Beyond practice</span></div>
     <article className={styles.leaf} data-base="return">
      <header className={styles.leafHead}><p className={styles.kicker}>Home again / Progression</p><span>HRD / 04</span></header>
      <h2 id="notes-heading">The last swing<br/>isn't the end.</h2>
      <p className={styles.lead}>Player accounts, tournaments and saved progression connect one session to the next.</p>
      <div id="overview" className={styles.projectNotes}><p>{data.intro}</p><p>{data.outcome}</p><dl><div><dt>Role</dt><dd>{data.role}</dd></div><div><dt>Scope</dt><dd>{data.scope}</dd></div><div><dt>Stack</dt><dd>{data.stack.join(" / ")}</dd></div></dl></div>
      <div className={styles.leafFoot}><span>Stefan Saladino / Case study 02</span><span>Field notes 04</span></div>
     </article>
    </section>
   </div>
  </div>
  <section ref={closing} className={styles.closing} aria-labelledby="next-heading" data-derby-handoff="field-to-shared">
   <div className={styles.handoffField} aria-hidden="true" style={{backgroundImage:`url("${FIELD}")`}}/>
   <div className={styles.handoffPaper} aria-hidden="true"/>
   <div className={styles.handoffCopy}><p className={styles.kicker}>Next case study / 03</p><h2 id="next-heading">From competition<br/>to connection.</h2><p>One game ends. A shared experience begins.</p><a href={nextHref} data-analytics-event="case_study_open" data-analytics-label={data.nextLabel}>{data.nextLabel}</a></div>
   <figure className={styles.handoffDevices}>
    <div className={deviceStyles.deviceSpace+" "+styles.handoffSpace} aria-hidden="true">
     {(["warm","cool"] as const).map(side=>(
      <div className={deviceStyles.devicePosition+" "+(side==="warm"?deviceStyles.deviceWarm:deviceStyles.deviceCool)+" "+styles.handoffPosition} key={side} data-device={side}>
       <div className={deviceStyles.deviceBody}>
        <div className={deviceStyles.deviceBack}/>
        <div className={deviceStyles.deviceRail}/>
        <div className={deviceStyles.deviceScreen}>
         <img src="/projects/collaborative-pwa-private-blurred.png" width={1013} height={2048} alt="" loading="lazy" decoding="async"/>
        </div>
        <div className={deviceStyles.deviceGlass}/>
        <div className={deviceStyles.deviceButton}/>
       </div>
      </div>
     ))}
    </div>
    <figcaption>Collaborative PWA / Original shared-home capture on both devices · Private names redacted</figcaption>
   </figure>
  </section>
  <div className={styles.credits}><span>Photographic references: Rogers Centre, Toronto. Images illustrate the ballpark atmosphere, not the game’s exact stadium geometry.</span><span><a href="https://commons.wikimedia.org/wiki/File:Rogers_Centre,_Toronto,_Canada_-_Toronto_Blue_Jays_stadium.jpg" target="_blank" rel="noreferrer">Rogers Centre aerial / Tim Gouw, CC0</a> · <a href="https://commons.wikimedia.org/wiki/File:Interior_of_Rogers_Centre_(Roof_Open)_2024.jpg" target="_blank" rel="noreferrer">Rogers Centre interior / JFVoll</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a>. Cropped and scaled in the browser.</span></div>
 </div>;
}
