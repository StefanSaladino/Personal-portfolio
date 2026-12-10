"use client";
/* eslint-disable @next/next/no-img-element */
import {useEffect,useRef,useState} from "react";
import {CaseSection} from "./CaseStudyPrimitives";
import {STADIUM} from "./DerbyHero";
import styles from "./DerbyOpeningFilm.module.css";

const FILM="/software-media/derby/swing.mp4";

export default function DerbyOpeningFilm(){
  const frame=useRef<HTMLDivElement>(null);
  const player=useRef<HTMLVideoElement>(null);
  const manualPause=useRef(false);
  const [failed,setFailed]=useState(false);
  const [playing,setPlaying]=useState(false);
  const [started,setStarted]=useState(false);
  const [ended,setEnded]=useState(false);

  useEffect(()=>{
    const element=frame.current,clip=player.current;
    if(!element||!clip||failed||typeof IntersectionObserver!=="function")return;
    const reduced=window.matchMedia("(prefers-reduced-motion: reduce)");
    let inView=false,attempted=false,disposed=false;
    const pause=()=>clip.pause();
    const sync=()=>{
      if(disposed)return;
      if(!inView||document.hidden){pause();return;}
      if(reduced.matches||manualPause.current||clip.ended||attempted)return;
      attempted=true;
      clip.muted=true;
      void clip.play().catch(()=>{/* A visible Play film button handles rejection. */});
    };
    const observer=new IntersectionObserver(entries=>{
      const entry=entries[0];if(!entry)return;
      const next=entry.isIntersecting&&entry.intersectionRatio>=.48;
      if(next!==inView){inView=next;attempted=false;sync();}
    },{threshold:[0,.48]});
    const preference=()=>{if(reduced.matches)pause();else{attempted=false;sync();}};
    const visibility=()=>{attempted=false;sync();};
    observer.observe(element);
    document.addEventListener("visibilitychange",visibility);
    reduced.addEventListener("change",preference);
    window.addEventListener("pagehide",pause);
    return ()=>{
      disposed=true;observer.disconnect();pause();
      document.removeEventListener("visibilitychange",visibility);
      reduced.removeEventListener("change",preference);
      window.removeEventListener("pagehide",pause);
    };
  },[failed]);

  const toggle=()=>{
    const clip=player.current;if(!clip)return;
    if(!clip.paused&&!clip.ended){manualPause.current=true;clip.pause();return;}
    manualPause.current=false;
    clip.muted=true;
    void clip.play().catch(()=>{setPlaying(false);});
  };

  return (
    <CaseSection id="opening-pitch" className={styles.chapter} labelledBy="opening-pitch-heading">
      <figure className={styles.film} data-derby-opening="r04-11" data-derby-refinement="r04-11r">
        <div ref={frame} className={styles.frame} data-film-started={started&&!failed}>
          <img className={styles.still} src={STADIUM} width={3080} height={2310} alt="" loading="lazy" decoding="async" referrerPolicy="no-referrer" onError={event=>{event.currentTarget.hidden=true;}}/>
          {!failed&&<video ref={player} src={FILM} muted playsInline preload="none" disablePictureInPicture tabIndex={-1} aria-label="Illustrative real baseball footage" onPlaying={()=>{setPlaying(true);setStarted(true);setEnded(false);}} onPause={()=>setPlaying(false)} onEnded={()=>{setPlaying(false);setEnded(true);}} onError={()=>{setPlaying(false);setFailed(true);}}/>}
          <div className={styles.shade} aria-hidden="true"/>
          <div className={styles.topline}><span>02 / Opening pitch</span><span>Real baseball footage</span></div>
          <div className={styles.copy}>
            <h2 id="opening-pitch-heading">A fraction<br/>of a second.</h2>
            <p>Timing. Contact. Flight.</p>
          </div>
          {!failed?<button type="button" className={styles.control} onClick={toggle}>{playing?"Pause film":ended?"Replay film":"Play film"}</button>:<p className={styles.unavailable}>Film unavailable</p>}
        </div>
        <figcaption><span>Real footage · Not gameplay</span><span>Muted playback</span></figcaption>
      </figure>
      <div className={styles.outro}><p className="section-index">From the field to the game</p><h3>Recreating that instant in a browser.</h3></div>
    </CaseSection>
  );
}
