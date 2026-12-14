"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";
import { CaseSection } from "./CaseStudyPrimitives";
import type { CaseStudyData } from "./CaseStudy";
import styles from "./TopSetHero.module.css";

const GYM = "/software-media/top-set/gym.jpg";
const FILM = "/software-media/top-set/bench.mp4";
const CAPTURE = "/projects/top-set-active-workout.jpeg";
type Intent = "auto" | "play" | "pause";

/** Native playback only. No scroll-driven seeking, pinned scenes, or fabricated product UI. */
export default function TopSetHero({data}:{data:Pick<CaseStudyData,"title"|"accent"|"imageSrc"|"imageAlt">}) {
  const frame = useRef<HTMLDivElement>(null);
  const film = useRef<HTMLVideoElement>(null);
  const intent = useRef<Intent>("auto");
  const [playing,setPlaying] = useState(false);
  const [hasFrame,setHasFrame] = useState(false);
  const [failed,setFailed] = useState(false);

  useEffect(()=>{
    const node=film.current, stage=frame.current;
    if(!node||!stage||failed)return;
    const policy=window.matchMedia("(prefers-reduced-motion: no-preference) and (min-width: 761px) and (min-height: 551px) and (min-aspect-ratio: 4/5)");
    let inView=false;
    const sync=()=>{
      const wants= intent.current==="play" || (intent.current==="auto" && policy.matches);
      if(inView && !document.hidden && wants){
        if(node.paused)void node.play().catch(()=>{/* Autoplay can be denied; the manual control remains. */});
      }else node.pause();
    };
    const observer=typeof IntersectionObserver==="undefined"?null:new IntersectionObserver(([entry])=>{
      inView=entry.isIntersecting && entry.intersectionRatio>=.25;
      sync();
    },{threshold:[0,.25]});
    observer?.observe(stage);
    const visibility=()=>{if(document.hidden)node.pause();else if(observer)sync();};
    const motionChange=()=>{if(!policy.matches&&intent.current==="auto")node.pause();else if(observer)sync();};
    document.addEventListener("visibilitychange",visibility);
    policy.addEventListener("change",motionChange);
    return ()=>{
      observer?.disconnect();
      document.removeEventListener("visibilitychange",visibility);
      policy.removeEventListener("change",motionChange);
      node.pause();
    };
  },[failed]);

  function toggleFilm(){
    const node=film.current;
    if(!node||failed)return;
    if(!node.paused){intent.current="pause";node.pause();}
    else{intent.current="play";void node.play().catch(()=>{/* Static fallback remains visible. */});}
  }

  return <CaseSection className={styles.hero} labelledBy="case-title">
    <div className={styles.sequence} data-topset-case-hero="r04-25">
      <div ref={frame} className={styles.frame} data-film-state={failed?"unavailable":playing?"playing":hasFrame?"paused":"still"}>
        <div className={styles.visual} aria-hidden="true">
          <img className={styles.poster} src={GYM} alt="" loading="eager" decoding="async" fetchPriority="high" onError={event=>{event.currentTarget.hidden=true;}}/>
          <video ref={film} className={styles.film} src={FILM} muted playsInline loop preload="none" disablePictureInPicture tabIndex={-1}
            onPlaying={()=>{setHasFrame(true);setPlaying(true);}}
            onPause={()=>setPlaying(false)}
            onError={()=>{setFailed(true);setPlaying(false);setHasFrame(false);}}/>
          <div className={styles.shade}/>
        </div>
        <div className={styles.topline}><span>Published product / Fitness PWA</span><span>Designed for the gym</span></div>
        <div className={styles.titleBlock}>
          <h1 id="case-title"><span>{data.title}</span>{" "}<em>{data.accent}</em></h1>
          <p className={styles.tagline}>The work behind the weight.</p>
          <p className={styles.lede}>A lifting-first workout tracker for the effort that happens between one set and the next.</p>
        </div>
        <div className={styles.filmBar}>
          <span>{failed?"Training still / Pexels":"Training footage / Mixkit · Still / Pexels"}</span>
          {!failed&&<button type="button" onClick={toggleFilm}>{playing?"Pause training film":"Play training film"}</button>}
        </div>
      </div>
      <div className={styles.bridge}>
        <figure className={styles.evidence}>
          <img src={data.imageSrc||CAPTURE} alt={data.imageAlt||"Original Top Set active workout capture"} width={1007} height={2047} loading="lazy" decoding="async"/>
          <figcaption>Active lift / Original application capture</figcaption>
        </figure>
        <div className={styles.bridgeCopy}>
          <p className={styles.kicker}>From training floor to application</p>
          <h2>Put in the work.<br/>Make it count.</h2>
          <p>Log the session, recover it after interruptions, and follow progress over time. The product is built around the workout itself, not a feed.</p>
          <a href="#overview">Explore the project</a>
        </div>
        <p className={styles.note}>Training imagery is illustrative. The application capture is genuine; it is not a record of the stock athlete’s workout.</p>
      </div>
    </div>
  </CaseSection>;
}
