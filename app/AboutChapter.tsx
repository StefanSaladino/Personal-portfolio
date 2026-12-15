"use client";
/* eslint-disable @next/next/no-img-element */
import {useEffect,useRef,useState} from "react";
import {mountClosingCue} from "./closing-cue.mjs";
import styles from "./AboutChapter.module.css";

const PORTRAIT="/work-media/about-portrait.jpeg";
const HAS_PORTRAIT=process.env.NEXT_PUBLIC_ABOUT_PORTRAIT==="true";

export default function AboutChapter(){
 const film=useRef<HTMLDivElement>(null);
 const narrative=useRef<HTMLDivElement>(null);
 const [unavailable,setUnavailable]=useState(!HAS_PORTRAIT);
 useEffect(()=>mountClosingCue(film.current),[]);
 useEffect(()=>mountClosingCue(narrative.current),[]);
 return <section id="about" tabIndex={-1} aria-labelledby="about-title" className={`editorial-about ${styles.chapter}`} data-about-redesign="r05-05f">
  <div className={styles.opening} data-portrait-unavailable={unavailable} ref={film}>
   <div className={styles.edition}><span>About</span><span>Maple, Ontario, Canada</span></div>
   <div className={styles.frame}>
    <h2 id="about-title" className={styles.identity}><span>Stefan</span>{" "}<span>Saladino<span className={styles.dot}>.</span></span></h2>
    {!unavailable&&<figure className={styles.portrait}>
     <img data-closing-portrait="" src={PORTRAIT} alt="Stefan Saladino standing at a coastal overlook at sunset" width={1152} height={1536} loading="lazy" decoding="async" onError={()=>setUnavailable(true)}/>
    </figure>}
    <div className={styles.titleCurtain} aria-hidden="true"><span>Behind</span><span>the work<span className={styles.dot}>.</span></span></div>
   </div>
   <div className={styles.credits}>
    <p className={styles.role}>Full-stack developer.<br/>Founder of <a href="https://boomerautomation.com/" target="_blank" rel="noreferrer" data-analytics-event="client_site_visit" data-analytics-label="Boomer Automation">Boomer Automation</a>.</p>
    <p className={styles.intro}>I build the experience you see and the systems that make it work.</p>
    <a className={styles.resume} href="/resume">View résumé</a>
   </div>
  </div>
  <div id="capabilities" tabIndex={-1} className={styles.story} ref={narrative}>
   <div className={`about-credit ${styles.storyLead}`}>
    <p className={styles.label}>From the trades to technology</p>
    <h3><span>I learned to build</span>{" "}<span>before I learned <em>to code<span className={styles.dot}>.</span></em></span></h3>
   </div>
   <div className={styles.storyBody}>
    <p className={styles.origin}>Before software, I led insulation crews. Working in the trades taught me to own the work, solve problems as they arise and see a job through to the end.</p>
    <div className={styles.present}>
     <p>Now I apply that same approach to full-stack development. I design the interface, write the application logic and build the systems underneath it, working primarily with TypeScript, React, Node.js and PostgreSQL.</p>
     <p>At Boomer Automation and in my own software projects, the goal is the same: build something that works as thoughtfully as it looks.</p>
     <div className={styles.storyLinks}><a href="/#software">Explore my software work</a><a href="#contact">Get in touch</a></div>
    </div>
   </div>
  </div>
 </section>;
}
