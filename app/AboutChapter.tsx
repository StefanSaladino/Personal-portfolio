"use client";
/* eslint-disable @next/next/no-img-element */
import {useEffect,useRef,useState} from "react";
import styles from "./AboutChapter.module.css";

const PORTRAIT="/work-media/about-portrait.jpeg";
const HAS_PORTRAIT=process.env.NEXT_PUBLIC_ABOUT_PORTRAIT==="true";

// One entrance, triggered before the composition reaches the viewport. No scroll timeline.
function usePortraitEntrance(){
 const ref=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  const node=ref.current;
  if(!node||typeof IntersectionObserver!=="function")return;
  const motion=matchMedia("(prefers-reduced-motion: no-preference) and (min-height: 551px)");
  if(!motion.matches)return;
  const observer=new IntersectionObserver(entries=>{
   if(!entries.some(entry=>entry.isIntersecting)||!motion.matches)return;
   node.dataset.arrived="true";
   observer.disconnect();
  },{rootMargin:"0px 0px 12% 0px",threshold:0});
  observer.observe(node);
  return ()=>{observer.disconnect();delete node.dataset.arrived;};
 },[]);
 return ref;
}

export default function AboutChapter(){
 const entrance=usePortraitEntrance();
 const [unavailable,setUnavailable]=useState(!HAS_PORTRAIT);
 return <section id="about" tabIndex={-1} aria-labelledby="about-title" className={`editorial-about ${styles.chapter}`} data-about-redesign="r05-05d">
  <div className={styles.opening} data-portrait-unavailable={unavailable} ref={entrance}>
   <div className={styles.introduction}>
    <div className={styles.edition}><span>About me</span><span>Maple, Ontario, Canada</span></div>
    <div className={styles.identity}>
     <p className={styles.preTitle}>The person behind the work</p>
     <h2 id="about-title"><span>Stefan</span><span>Saladino<span className={styles.dot}>.</span></span></h2>
     <p className={styles.role}>Full-stack developer.<br/>Founder of <a href="https://boomerautomation.com/" target="_blank" rel="noreferrer" data-analytics-event="client_site_visit" data-analytics-label="Boomer Automation">Boomer Automation</a>.</p>
    </div>
    <div className={styles.introFoot}>
     <p>I build websites and software, from the experience you see to the systems that make it work.</p>
     <a className={styles.resume} href="/resume">View résumé</a>
    </div>
   </div>
   {!unavailable&&<figure className={styles.portrait}>
    <img src={PORTRAIT} alt="Stefan Saladino standing at a coastal overlook at sunset" width={1152} height={1536} loading="lazy" decoding="async" onError={()=>setUnavailable(true)}/>
   </figure>}
  </div>
  <div id="capabilities" tabIndex={-1} className={styles.story}>
   <div className={`about-credit ${styles.storyLead}`}>
    <p className={styles.label}>From the trades to technology</p>
    <h3>I've always liked<br/> building things<span className={styles.dot}>.</span></h3>
   </div>
   <div className={styles.storyBody}>
    <p>Before software, I led insulation crews. The trades taught me to take ownership of the work, solve problems as they arise and see a job through to the end.</p>
    <p>Today, I bring that approach to full-stack development, designing interfaces, writing application logic and building the data systems underneath. I work primarily with TypeScript, React, Node.js and PostgreSQL.</p>
    <p>Through Boomer Automation and my own software projects, I combine creative design with engineering. I want the finished product to work as thoughtfully as it looks.</p>
    <div className={styles.storyLinks}><a href="/#software">Explore my software work</a><a href="#contact">Get in touch</a></div>
   </div>
  </div>
 </section>;
}
