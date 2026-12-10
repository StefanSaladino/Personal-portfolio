"use client";
import {useEffect,useRef,useState} from "react";
import styles from "./DerbyOpeningFilm.module.css";
const FILM="/software-media/derby/swing.mp4";

export default function DerbyOpeningFilm({active,enhanced,stadium}:{active:boolean;enhanced:boolean;stadium:string}){
 const player=useRef<HTMLVideoElement>(null);
 const frame=useRef<HTMLElement>(null);
 const [failed,setFailed]=useState(false);
 const [playing,setPlaying]=useState(false);
 const [started,setStarted]=useState(false);
 const [ended,setEnded]=useState(false);
 const [wide,setWide]=useState(false);
 const manualPause=useRef(false);

 useEffect(()=>{
  const clip=player.current;if(!clip||failed)return;
  if(!enhanced||!active){clip.pause();return;}
  const sync=()=>{
   if(document.hidden){clip.pause();return;}
   if(!manualPause.current&&!clip.ended){clip.muted=true;void clip.play().catch(()=>{});}
  };
  sync();document.addEventListener("visibilitychange",sync);
  return()=>{document.removeEventListener("visibilitychange",sync);clip.pause();};
 },[active,enhanced,failed]);
 // In the normal-flow fallback, explicit manual playback also stops offscreen.
 useEffect(()=>{
  const clip=player.current,element=frame.current;if(!clip||!element||failed||enhanced)return;
  const hide=()=>{if(document.hidden)clip.pause();};
  document.addEventListener("visibilitychange",hide);
  const observer=typeof IntersectionObserver==="function"?new IntersectionObserver(entries=>{
   if(entries.some(entry=>!entry.isIntersecting))clip.pause();
  }):null;
  observer?.observe(element);
  return()=>{observer?.disconnect();document.removeEventListener("visibilitychange",hide);clip.pause();};
 },[enhanced,failed]);
 const toggle=()=>{
  const clip=player.current;if(!clip)return;
  if(!clip.paused&&!clip.ended){manualPause.current=true;clip.pause();return;}
  manualPause.current=false;clip.muted=true;void clip.play().catch(()=>setPlaying(false));
 };
 return <figure ref={frame} className={styles.film} data-derby-opening="r04-11" data-film-started={started&&!failed} data-film-wide={wide}>
  <div className={styles.fallback} style={{backgroundImage:"url("+stadium+")"}} aria-hidden="true"/>
  {!failed&&<video ref={player} src={FILM} muted playsInline preload="none" disablePictureInPicture tabIndex={-1} aria-label="Illustrative real baseball footage, not gameplay" onPlaying={()=>{setStarted(true);setPlaying(true);setEnded(false);}} onPause={()=>setPlaying(false)} onEnded={()=>{setPlaying(false);setEnded(true);}} onError={()=>{setPlaying(false);setFailed(true);}}/>}
  <div className={styles.shade} aria-hidden="true"/>
  <div className={styles.topline}><span>02 / The opening pitch</span><span>Real footage · Not gameplay</span></div>
  <div className={styles.bottom}><figcaption>Timing.<br/>Contact.<br/>Flight.</figcaption>{!failed?<div className={styles.controls}><button type="button" className={styles.control} onClick={toggle}>{playing?"Pause film":ended?"Replay film":"Play film"}</button><button type="button" className={`${styles.control} ${styles.framing}`} aria-pressed={wide} onClick={()=>setWide(value=>!value)}>{wide?"Close crop":"Full frame"}</button></div>:<span className={styles.unavailable}>Film unavailable</span>}</div>
 </figure>;
}
