/* eslint-disable @next/next/no-img-element */
"use client";
import { useEffect,useRef } from "react";
import { openingFrame } from "./opening-motion.mjs";
import styles from "./CinematicOpening.module.css";

const capture="/projects/oltre-opening.webp";
const panels=["top","middle","bottom"] as const;

export default function CinematicOpening(){
 const root=useRef<HTMLElement>(null), stage=useRef<HTMLDivElement>(null), sceneHost=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  const rootNode=root.current,stageNode=stage.current;if(!rootNode||!stageNode)return;
  // Capture non-null element types for the nested RAF render function.
  const el:HTMLElement=rootNode,view:HTMLDivElement=stageNode;
  const reduced=matchMedia("(prefers-reduced-motion: reduce)"),mobile=matchMedia("(max-width: 820px)"),pointer=matchMedia("(hover:hover) and (pointer:fine)");
  type Engine = {ready:Promise<void>;render:(frame:ReturnType<typeof openingFrame>,p:number,mobile:boolean,x:number,y:number)=>boolean;dispose:()=>void};
  let raf=0,visible=true,tx=0,ty=0,x=0,y=0,previous=0;
  let engine:Engine|null=null,disposed=false,loading=false,failed=false,epoch=0;
  const host=sceneHost.current;
  const fallback=()=>{view.removeAttribute("data-webgl");engine?.dispose();engine=null;};
  const fail=()=>{failed=true;fallback();};
  const load=async()=>{
   if(!host||loading||engine||failed||disposed||reduced.matches)return;
   loading=true;const ticket=++epoch;
   try{
    const url="/cinema/opening-scene.mjs";
    const mod=await import(/* webpackIgnore: true */ url) as {createOpeningScene:(h:HTMLDivElement,c:string,f:()=>void)=>Engine};
    if(disposed||reduced.matches||ticket!==epoch)return;
    const candidate=mod.createOpeningScene(host,capture,fail);engine=candidate;
    await candidate.ready;
    if(disposed||reduced.matches||ticket!==epoch){candidate.dispose();return}
    request();
   }catch{if(!disposed&&ticket===epoch&&!reduced.matches)fail();}
   finally{if(ticket===epoch)loading=false;}
  };
  const prop=(key:string,value:number)=>view.style.setProperty("--"+key,value.toFixed(5));
  const request=()=>{if(!raf&&visible&&!document.hidden&&!reduced.matches)raf=requestAnimationFrame(draw)};
  function draw(now:number){
   raf=0;if(!visible||document.hidden||reduced.matches)return;
   const dt=previous?Math.min(48,now-previous):16;previous=now;
   const ease=1-Math.exp(-dt/115);x+=(tx-x)*ease;y+=(ty-y)*ease;
   const distance=Math.max(1,el.offsetHeight-view.offsetHeight);
   const progress=Math.max(0,Math.min(1,-el.getBoundingClientRect().top/distance));
   const s=openingFrame(progress,mobile.matches);
   Object.entries(s).forEach(([k,v])=>prop(k,v));prop("pointer-x",x);prop("pointer-y",y);
   if(engine){try{if(engine.render(s,progress,mobile.matches,x,y))view.setAttribute("data-webgl","true");}catch{fail();}}
   if(Math.abs(tx-x)+Math.abs(ty-y)>.003)request();else previous=0;
  }
  const move=(e:PointerEvent)=>{if(!pointer.matches||e.pointerType==="touch"||reduced.matches)return;const r=view.getBoundingClientRect();tx=Math.max(-1,Math.min(1,(e.clientX-r.left)/r.width*2-1));ty=Math.max(-1,Math.min(1,(e.clientY-r.top)/r.height*2-1));request()};
  const leave=()=>{tx=ty=0;request()};
  const reset=()=>{cancelAnimationFrame(raf);raf=0;previous=0;tx=ty=x=y=0;el.toggleAttribute("data-still",reduced.matches);if(reduced.matches){epoch++;loading=false;fallback();Object.entries(openingFrame(.36,mobile.matches)).forEach(([k,v])=>prop(k,v));prop("pointer-x",0);prop("pointer-y",0)}else {request();void load();}};
  const visibility=()=>{if(document.hidden){cancelAnimationFrame(raf);raf=0;previous=0}else request()};
  const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible)request();else{cancelAnimationFrame(raf);raf=0;previous=0}});
  observer.observe(el);
  window.addEventListener("scroll",request,{passive:true});window.addEventListener("resize",request,{passive:true});
  view.addEventListener("pointermove",move,{passive:true});view.addEventListener("pointerleave",leave);
  reduced.addEventListener("change",reset);mobile.addEventListener("change",reset);pointer.addEventListener("change",leave);
  document.addEventListener("visibilitychange",visibility);reset();
  return()=>{disposed=true;epoch++;fallback();cancelAnimationFrame(raf);observer.disconnect();window.removeEventListener("scroll",request);window.removeEventListener("resize",request);view.removeEventListener("pointermove",move);view.removeEventListener("pointerleave",leave);reduced.removeEventListener("change",reset);mobile.removeEventListener("change",reset);pointer.removeEventListener("change",leave);document.removeEventListener("visibilitychange",visibility)};
 },[]);
 return (
  <section id="top" ref={root} className={styles.opening} aria-labelledby="opening-title" data-opening="beyond-the-surface">
   <div ref={stage} className={styles.stage}>
    <div className={styles.room} aria-hidden="true"/>
    <div className={styles.camera} aria-hidden="true">
     <div className={styles.exhibit}>
      <div className={styles.substrate}/>
      <div className={styles.complete}><img src={capture} alt="" width={1440} height={900} fetchPriority="high" decoding="async"/></div>
      {panels.map((part,i)=><div key={part} className={styles.panel} data-part={part} style={{"--part":i} as React.CSSProperties}><img src={capture} alt="" width={1440} height={900} decoding="async"/></div>)}
      <div className={styles.rim}/>
     </div>
    </div>
    <div ref={sceneHost} className={styles.webgl} aria-hidden="true"/>
    <div className={styles.shade} aria-hidden="true"/>
    <div className={styles.copy}>
     <h1 id="opening-title">Ideas made<br/>tangible.</h1>
     <p>Stefan Saladino. Software engineering<br className={styles.desktopBreak}/> &amp; digital experiences.</p>
     <a href="#work" className={styles.cta}>Explore my work <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>
    </div>
    <div className={styles.credit}>OLTRE — Creative website study</div>
    <a className={styles.scroll} href="#work" aria-label="Go to selected work"><span aria-hidden="true">↓</span></a>
   </div>
  </section>
 );
}
