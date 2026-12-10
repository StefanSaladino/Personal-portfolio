"use client";
/* eslint-disable @next/next/no-img-element */
import {useEffect,useRef,useState} from "react";
import {CaseSection} from "./CaseStudyPrimitives";
import styles from "./DerbyOpeningFilm.module.css";

const FILM="/software-media/derby/swing.mp4";
const POSTER="https://cdn.stocksnap.io/img-thumbs/960w/baseball-ball_TXQJEEV01S.jpg";

export default function DerbyOpeningFilm(){
  const frame=useRef<HTMLDivElement>(null);
  const player=useRef<HTMLVideoElement>(null);
  const [failed,setFailed]=useState(false);

  useEffect(()=>{
    const element=frame.current, clip=player.current;
    if(!element||!clip||failed||typeof IntersectionObserver!=="function")return;
    const reduced=window.matchMedia("(prefers-reduced-motion: reduce)");
    let inView=false, attempted=false, disposed=false;
    const pause=()=>clip.pause();
    const sync=()=>{
      if(disposed)return;
      if(!inView||document.hidden){pause();return;}
      if(reduced.matches||attempted)return;
      attempted=true;
      clip.muted=true;
      // Play at the native media clock. Never tie currentTime to scrolling.
      void clip.play().catch(()=>{/* Native controls remain available. */});
    };
    const observer=new IntersectionObserver(entries=>{
      const entry=entries[0];if(!entry)return;
      inView=entry.isIntersecting&&entry.intersectionRatio>=.55;
      sync();
    },{threshold:[0,.55]});
    const preference=()=>{if(reduced.matches)pause();else sync();};
    const pagehide=()=>pause();
    observer.observe(element);
    document.addEventListener("visibilitychange",sync);
    reduced.addEventListener("change",preference);
    window.addEventListener("pagehide",pagehide);
    return ()=>{
      disposed=true;observer.disconnect();pause();
      document.removeEventListener("visibilitychange",sync);
      reduced.removeEventListener("change",preference);
      window.removeEventListener("pagehide",pagehide);
    };
  },[failed]);

  return (
    <CaseSection id="opening-pitch" className={styles.chapter} labelledBy="opening-pitch-heading">
      <header className={styles.header}>
        <p className="section-index">Opening pitch / Film study</p>
        <h2 id="opening-pitch-heading">A fraction of a second.</h2>
        <p>Timing, contact and flight. The real sport sets the rhythm for the game that follows.</p>
      </header>
      <figure className={styles.film} data-derby-opening="r04-11">
        <div ref={frame} className={styles.frame}>
          {failed ? <div className={styles.still}>
            <img src={POSTER} width={960} height={638} alt="Baseball photograph" loading="lazy" decoding="async" onError={event=>{event.currentTarget.hidden=true;}}/>
            <p>Film unavailable. Continue to the product below.</p>
          </div> : <video ref={player} src={FILM} poster={POSTER} muted playsInline preload="none" controls disablePictureInPicture aria-label="Real baseball footage; illustrative, not gameplay" onError={()=>setFailed(true)}/>}
        </div>
        <figcaption><span>Real baseball footage · Not gameplay</span><span>Native playback · Sound muted by default</span></figcaption>
      </figure>
      <div className={styles.outro}>
        <span className="section-index">From sport to software</span>
        <p>The next challenge is making that rhythm feel right in a browser.</p>
      </div>
    </CaseSection>
  );
}
