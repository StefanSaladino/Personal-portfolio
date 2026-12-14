"use client";
/* eslint-disable @next/next/no-img-element */
import {useEffect,useRef,useState} from "react";
import {mountClosingCue} from "./closing-cue.mjs";
import styles from "./AboutChapter.module.css";

const PORTRAIT="/work-media/about-portrait.jpeg";
const HAS_PORTRAIT=process.env.NEXT_PUBLIC_ABOUT_PORTRAIT==="true";
const SHOTS=["boomer.webp","calibre.webp","oltre.webp"] as const;

export default function AboutChapter(){
 const film=useRef<HTMLDivElement>(null);
 const narrative=useRef<HTMLDivElement>(null);
 const [unavailable,setUnavailable]=useState(!HAS_PORTRAIT);
 useEffect(()=>mountClosingCue(film.current),[]);
 useEffect(()=>mountClosingCue(narrative.current),[]);
 return <section id="about" tabIndex={-1} aria-labelledby="about-title" className={`editorial-about ${styles.chapter}`} data-about-redesign="r05-05e">
  <div className={styles.opening} data-portrait-unavailable={unavailable} ref={film}>
   <div className={styles.edition}><span>The person behind the work</span><span>Maple, Ontario, Canada</span></div>
   <div className={styles.frame}>
    <div className={styles.identity}>
     <p className={styles.preTitle}>About me</p>
     <h2 id="about-title"><span>Stefan</span><span>Saladino<span className={styles.dot}>.</span></span></h2>
     <p className={styles.role}>Full-stack developer.<br/>Founder of <a href="https://boomerautomation.com/" target="_blank" rel="noreferrer" data-analytics-event="client_site_visit" data-analytics-label="Boomer Automation">Boomer Automation</a>.</p>
    </div>
    {!unavailable&&<figure className={styles.portrait}>
     <img data-closing-portrait="" src={PORTRAIT} alt="Stefan Saladino standing at a coastal overlook at sunset" width={1152} height={1536} loading="lazy" decoding="async" onError={()=>setUnavailable(true)}/>
    </figure>}
   </div>
   <div className={styles.introFoot}>
    <p>I build websites and software, from the experience you see to the systems that make it work.</p>
    <a className={styles.resume} href="/resume">View résumé</a>
   </div>
   {!unavailable&&<div className={styles.montage} aria-hidden="true">
    {SHOTS.map((shot,index)=><div key={shot} className={styles.shot} data-shot={index}><img data-closing-shot="" src={`/work-media/${shot}`} alt="" loading="lazy" decoding="async"/></div>)}
   </div>}
  </div>
  <div id="capabilities" tabIndex={-1} className={styles.story} ref={narrative}>
   <div className={`about-credit ${styles.storyLead}`}>
    <p className={styles.label}>From the trades to technology</p>
    <h3><span>The tools changed.</span><span>The mindset didn’t<span className={styles.dot}>.</span></span></h3>
   </div>
   <div className={styles.storyBody}>
    <div className={styles.passage}>
     <p className={styles.label}>Before software</p>
     <p>I led insulation crews. The trades taught me to take ownership of the work, solve problems as they arise and see a job through to the end.</p>
    </div>
    <div className={styles.passage}>
     <p className={styles.label}>Today</p>
     <p>I bring that approach to full-stack development, designing interfaces, writing application logic and building the data systems underneath. I work primarily with TypeScript, React, Node.js and PostgreSQL.</p>
    </div>
    <div className={styles.passage}>
     <p className={styles.label}>What drives the work</p>
     <p>Through Boomer Automation and my own software projects, I combine creative design with engineering. I want the finished product to work as thoughtfully as it looks.</p>
    </div>
    <div className={styles.storyLinks}><a href="/#software">Explore my software work</a><a href="#contact">Get in touch</a></div>
   </div>
  </div>
 </section>;
}
