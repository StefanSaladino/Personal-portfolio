"use client";
/* eslint-disable @next/next/no-img-element */
import {useEffect,useRef,useState,useMemo} from "react";
import {CaseSection} from "./CaseStudyPrimitives";
import {flightModel,flightPoint,flightTrace,WALL_FT,WALL_HEIGHT_FT,SPEED_MIN,SPEED_MAX,ANGLE_MIN,ANGLE_MAX} from "./derby-flight.mjs";
import styles from "./DerbyFlightChapter.module.css";

// Calibrated side view. The photo is atmosphere, not a surveyed playing field.
const FIELD="https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/SunTrust_Park_view_behind_home_plate%2C_May_2017.jpg/3840px-SunTrust_Park_view_behind_home_plate%2C_May_2017.jpg";
const X=48,Y=244,W=672,H=210,MAX_X=900,MAX_Y=250;
const px=(feet:number)=>X+feet/MAX_X*W;
const py=(feet:number)=>Y-feet/MAX_Y*H;
const presets=[{label:"Line drive",speed:95,angle:12},{label:"Deep fly",speed:105,angle:30},{label:"High fly",speed:90,angle:49}];
const outcomeText={short:"Lands before the wall.",wall:"Hits the sample wall.",clear:"Clears the sample wall."};
type ReplayState="ready"|"flying"|"complete"|"stopped";

export default function DerbyFlightChapter(){
 const [speed,setSpeed]=useState(105),[angle,setAngle]=useState(30);
 const [state,setState]=useState<ReplayState>("ready");
 const model=useMemo(()=>flightModel(speed,angle),[speed,angle]);
 const trace=useMemo(()=>flightTrace(model),[model]);
 const plot=useRef<HTMLDivElement>(null),marker=useRef<SVGCircleElement>(null),line=useRef<SVGPathElement>(null);
 const raf=useRef<number|null>(null),motion=useRef(false);
 const stateRef=useRef<ReplayState>("ready");
 const path=trace.map((p,i)=>(i?"L":"M")+px(p.x).toFixed(2)+" "+py(p.y).toFixed(2)).join(" ");
 const lengths=useMemo(()=>{const values=[0];for(let i=1;i<trace.length;i++){values.push(values[i-1]+Math.hypot(px(trace[i].x)-px(trace[i-1].x),py(trace[i].y)-py(trace[i-1].y)));}return values;},[trace]);
 function move(t:number){
  const p=flightPoint(model,t);
  marker.current?.setAttribute("cx",String(px(p.x)));
  marker.current?.setAttribute("cy",String(py(p.y)));
  // A normalized stroke length reveals the traveled portion without creating new nodes.
  const l=line.current;
  if(l){const sample=Math.max(0,Math.min(1,t/model.duration))*(lengths.length-1),i=Math.floor(sample),a=lengths[i],b=lengths[Math.min(i+1,lengths.length-1)];l.style.strokeDashoffset=String(1-(a+(b-a)*(sample-i))/Math.max(.001,lengths[lengths.length-1]));}
 }
 function stop(next:ReplayState){
  if(raf.current!==null){cancelAnimationFrame(raf.current);raf.current=null;}
  stateRef.current=next;setState(next);
 }
 useEffect(()=>{
  stateRef.current="ready";setState("ready");
  if(raf.current!==null){cancelAnimationFrame(raf.current);raf.current=null;}
  marker.current?.setAttribute("cx",String(px(0)));
  marker.current?.setAttribute("cy",String(py(3)));
  if(line.current)line.current.style.strokeDashoffset="1";
 },[model]);
 useEffect(()=>{
  const media=window.matchMedia("(prefers-reduced-motion: reduce)");
  motion.current=media.matches;
  const interrupt=()=>{if(stateRef.current==="flying")stop("stopped");};
  const change=()=>{motion.current=media.matches;interrupt();};
  const hide=()=>{if(document.hidden)interrupt();};
  const observer=typeof IntersectionObserver==="function"?new IntersectionObserver(entries=>{
   if(entries.some(entry=>!entry.isIntersecting))interrupt();
  }):null;
  if(plot.current)observer?.observe(plot.current);
  media.addEventListener("change",change);document.addEventListener("visibilitychange",hide);
  window.addEventListener("pagehide",interrupt);
  return()=>{if(raf.current!==null)cancelAnimationFrame(raf.current);raf.current=null;observer?.disconnect();media.removeEventListener("change",change);document.removeEventListener("visibilitychange",hide);window.removeEventListener("pagehide",interrupt);};
 },[]);
 function launch(){
  if(raf.current!==null)cancelAnimationFrame(raf.current);
  raf.current=null;
  if(motion.current){move(model.duration);stop("complete");return;}
  move(0);stateRef.current="flying";setState("flying");
  let start:number|undefined;
  const tick=(now:number)=>{
   if(stateRef.current!=="flying")return;
   start??=now;
   const t=Math.min(model.duration,(now-start)/1000*1.45);
   move(t);
   if(t>=model.duration){stop("complete");return;}
   raf.current=requestAnimationFrame(tick);
  };
  raf.current=requestAnimationFrame(tick);
 }
 const final=flightPoint(model,model.duration);
 return <CaseSection id="ball-flight" className={styles.chapter} labelledBy="flight-heading">
  <div className={styles.scene} data-derby-flight="contact-02">
   <div className={styles.photo} aria-hidden="true"><img src={FIELD} width={3840} height={2560} alt="" loading="lazy" decoding="async" referrerPolicy="no-referrer" onError={e=>{e.currentTarget.hidden=true;}}/></div>
   <header className={styles.header}><p className={styles.kicker}>02 / After contact</p><h2 id="flight-heading">Will it<br/>leave the yard?</h2><p>Change the speed and angle. Send the ball into flight.</p></header>
   <div className={styles.instrument}>
    <div className={styles.instrumentTop}><span>FLIGHT TRACK / SIDE VIEW</span><span>ILLUSTRATIVE MODEL</span></div>
    <div ref={plot} className={styles.plot} data-flight-state={state}>
     <svg viewBox="0 0 756 280" role="img" aria-label={`Conceptual trajectory at ${speed} miles per hour and ${angle} degrees. ${outcomeText[model.outcome]}`}>
      <g className={styles.grid} aria-hidden="true">
       {[0,100,200].map(y=><g key={y}><line x1={X} x2={X+W} y1={py(y)} y2={py(y)}/><text x={X-9} y={py(y)+5} textAnchor="end">{y}</text></g>)}
       {[0,200,400,600,800].map(x=><g key={x}><line x1={px(x)} x2={px(x)} y1={Y-H} y2={Y}/><text x={px(x)} y={Y+24} textAnchor="middle">{x}</text></g>)}
      </g>
      <path d={`M${X} ${Y}H${X+W}`} className={styles.ground}/>
      <path d={`M${px(WALL_FT)} ${Y}V${py(WALL_HEIGHT_FT)}`} className={styles.wall}/>
      <path d={`M${px(WALL_FT)} ${py(WALL_HEIGHT_FT)}V${Y-H}`} className={styles.wallGuide}/>
      <text x={px(WALL_FT)+8} y={Y-H+18} className={styles.wallLabel}>400 FT WALL</text>
      <path d={path} className={styles.previewPath}/>
      <path ref={line} d={path} pathLength={1} className={styles.livePath} strokeDasharray="1" strokeDashoffset="1"/>
      <circle cx={px(final.x)} cy={py(final.y)} r="4" className={styles.destination}/>
      <circle ref={marker} cx={px(0)} cy={py(3)} r="7" className={styles.ball}/>
     </svg>
     <div className={styles.axis}><span>HEIGHT (FT)</span><span>DISTANCE (FT)</span></div>
    </div>
    <div className={styles.score}>
     <div><small>EXIT VELOCITY</small><strong>{speed}<em> mph</em></strong></div>
     <div><small>LAUNCH ANGLE</small><strong>{angle}<em>°</em></strong></div>
     <div><small>FREE-FLIGHT RANGE</small><strong>{Math.round(model.range)}<em> ft</em></strong></div>
    </div>
    <div className={styles.controls}>
     <div className={styles.presets} role="group" aria-label="Select a hit profile">{presets.map(p=><button type="button" key={p.label} aria-pressed={speed===p.speed&&angle===p.angle} onClick={()=>{stop("ready");move(0);setSpeed(p.speed);setAngle(p.angle);}}>{p.label}</button>)}</div>
     <div className={styles.sliders}>
      <label>Exit velocity <span>{speed} mph</span><input type="range" min={SPEED_MIN} max={SPEED_MAX} step={1} value={speed} onChange={e=>{stop("ready");setSpeed(Number(e.target.value));}}/></label>
      <label>Launch angle <span>{angle}°</span><input type="range" min={ANGLE_MIN} max={ANGLE_MAX} step={1} value={angle} onChange={e=>{stop("ready");setAngle(Number(e.target.value));}}/></label>
     </div>
     <div className={styles.launchRow}><button className={styles.launch} type="button" onClick={state==="flying"?()=>stop("stopped"):launch}>{state==="flying"?"Stop replay":state==="complete"?"Hit again":"Hit the ball"}</button>
      <div className={styles.feedback} role="status" aria-live="polite">{state==="flying"?"Ball in flight…":state==="complete"?outcomeText[model.outcome]:state==="stopped"?"Replay stopped.":"Ready for contact."}</div></div>
    </div>
   </div>
   <p className={styles.disclaimer}>Simplified projectile in a vacuum. Sample fence: 400 ft away, 10 ft high. Axes use different scales. Free-flight range ignores the wall; replay stops at a wall strike. Not the actual game engine, real stadium geometry or measured gameplay.</p>
  </div>
  <div className={styles.bridge}><p className="section-index">From physics to software</p><h3>Every swing has a consequence.</h3><p>The actual practice screen reports timing, contact, exit velocity, launch angle and distance. The exhibit illustrates why those values matter; it does not reproduce the game’s flight or collision algorithm.</p></div>
 </CaseSection>;
}
