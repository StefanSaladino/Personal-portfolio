/* eslint-disable @next/next/no-img-element */
"use client";
import {useEffect,useRef,useState} from "react";
import {openingFrame} from "./opening-motion.mjs";
import styles from "./CinematicOpening.module.css";

const poster="/cinema/oltre-apertura.jpg",film="/cinema/oltre-apertura.mp4";
type Engine={ready:Promise<void>;render:(frame:ReturnType<typeof openingFrame>,video:HTMLVideoElement)=>boolean;dispose:()=>void};
export default function CinematicOpening(){
 const root=useRef<HTMLElement>(null),stage=useRef<HTMLDivElement>(null),media=useRef<HTMLVideoElement>(null),sceneHost=useRef<HTMLDivElement>(null);
 const [paused,setPaused]=useState(false),[motionAllowed,setMotionAllowed]=useState(false);
 const pausedRef=useRef(false),syncRef=useRef<(()=>void)|null>(null);
 useEffect(()=>{
  const section=root.current,viewport=stage.current,filmElement=media.current,canvasHost=sceneHost.current;
  if(!section||!viewport||!filmElement||!canvasHost)return;
  const el:HTMLElement=section,view:HTMLDivElement=viewport,video:HTMLVideoElement=filmElement,host:HTMLDivElement=canvasHost;
  const reduced=matchMedia("(prefers-reduced-motion: reduce)"),mobile=matchMedia("(max-width:820px)");
  let raf=0,disposed=false,visible=true,engine:Engine|null=null,loading=false,failed=false,epoch=0,playing=false;
  const fallback=()=>{view.removeAttribute("data-webgl");engine?.dispose();engine=null;};
  const fail=()=>{failed=true;fallback();};
  const active=()=>!disposed&&visible&&!document.hidden&&!reduced.matches&&!pausedRef.current;
  const request=()=>{if(!raf&&visible&&!document.hidden&&!disposed)raf=requestAnimationFrame(draw)};
  function draw(){
   raf=0;if(disposed||!visible||document.hidden)return;
   const p=reduced.matches?0:Math.max(0,Math.min(1,-el.getBoundingClientRect().top/Math.max(1,el.offsetHeight-view.offsetHeight)));
   const f=openingFrame(p,mobile.matches);
   Object.entries(f).forEach(([k,v])=>view.style.setProperty("--"+k,v.toFixed(5)));
   if(engine&&!reduced.matches){try{if(engine.render(f,video))view.setAttribute("data-webgl","true");}catch{fail();}}
   if(active()&&playing&&engine)request();
  }
  const load=async()=>{
   if(loading||engine||failed||!active())return;
   loading=true;const ticket=++epoch;
   try{
    const url="/cinema/opening-scene.mjs";
    const mod=await import(/* webpackIgnore: true */ url) as {createOpeningScene:(h:HTMLDivElement,p:string,f:()=>void)=>Engine};
    if(disposed||ticket!==epoch||reduced.matches)return;
    const candidate=mod.createOpeningScene(host,poster,fail);engine=candidate;
    await candidate.ready;
    if(disposed||ticket!==epoch||reduced.matches){candidate.dispose();return}
    request();
   }catch{if(!disposed&&ticket===epoch)fail();}
   finally{if(ticket===epoch)loading=false;}
  };
  const sync=()=>{
   if(!active()){video.pause();playing=false;request();return}
   if(!video.getAttribute("src")){video.src=film;video.load();}
   video.muted=true;
   void video.play().then(()=>{if(!active())video.pause();else{playing=true;request()}}).catch(()=>{playing=false;request()});
   void load();request();
  };
  syncRef.current=sync;
  const onPlaying=()=>{playing=true;view.setAttribute("data-film-playing","true");request()};
  const onPause=()=>{playing=false;request()};
  const onError=()=>{playing=false;view.removeAttribute("data-film-playing");request()};
  const policy=()=>{setMotionAllowed(!reduced.matches);if(reduced.matches){epoch++;loading=false;fallback();video.pause();playing=false;view.removeAttribute("data-film-playing");}sync()};
  const visibility=()=>{if(document.hidden){cancelAnimationFrame(raf);raf=0;}sync()};
  const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(!visible){cancelAnimationFrame(raf);raf=0;}sync()});
  observer.observe(el);
  window.addEventListener("scroll",request,{passive:true});window.addEventListener("resize",request,{passive:true});
  reduced.addEventListener("change",policy);mobile.addEventListener("change",request);
  document.addEventListener("visibilitychange",visibility);
  video.addEventListener("playing",onPlaying);video.addEventListener("pause",onPause);video.addEventListener("error",onError);
  policy();
  return()=>{disposed=true;epoch++;syncRef.current=null;cancelAnimationFrame(raf);observer.disconnect();fallback();video.pause();video.removeAttribute("src");video.load();window.removeEventListener("scroll",request);window.removeEventListener("resize",request);reduced.removeEventListener("change",policy);mobile.removeEventListener("change",request);document.removeEventListener("visibilitychange",visibility);video.removeEventListener("playing",onPlaying);video.removeEventListener("pause",onPause);video.removeEventListener("error",onError);};
 },[]);
 const toggle=()=>{pausedRef.current=!pausedRef.current;setPaused(pausedRef.current);syncRef.current?.()};
 return (
  <section id="top" ref={root} className={styles.opening} aria-labelledby="opening-title" data-opening="beyond-the-surface" data-pass="p05-p06">
   <div ref={stage} className={styles.stage}>
    <div className={styles.surround} aria-hidden="true"/>
    <div className={styles.aperture} aria-hidden="true">
     <div className={styles.film}>
      <img src={poster} alt="" fetchPriority="high" width={1440} height={810}/>
      <video ref={media} muted playsInline loop preload="none" poster={poster} disablePictureInPicture aria-hidden="true" tabIndex={-1}/>
     </div>
     <div ref={sceneHost} className={styles.webgl}/>
    </div>
    <div className={styles.grade} aria-hidden="true"/>
    <div className={styles.originalInterface} aria-hidden="true">
     <div className={styles.originalTitle}>OLTRE<span>.</span></div>
     <div className={styles.originalDetails}><p>Al di sopra dell’ordinario.</p><span>Un viaggio tra le montagne italiane.</span></div>
     <div className={styles.originalEdge}><span>Dolomiti / Italia</span><span>Creative website study</span></div>
    </div>
    <div className={styles.intro}>
     <div className={styles.identity}>Stefan Saladino</div>
     <h1 id="opening-title">Ideas made<br/>tangible.</h1>
     <div className={styles.summary}>
      <p>Software engineering &amp; digital experiences.</p>
      <a href="#work" className={styles.cta}>Explore my work</a>
     </div>
    </div>
    <div className={styles.transport}>
     <span className={styles.credit}>From OLTRE · footage by Rui Veiga</span>
     {motionAllowed&&<button type="button" onClick={toggle} className={styles.motion} aria-pressed={paused}>{paused?"Play film":"Pause film"}</button>}
    </div>
    <div className={styles.handoff} aria-hidden="true"/>
   </div>
  </section>
 );
}
