"use client";
/* eslint-disable @next/next/no-img-element */
import {useState} from "react";
import {useEntrance} from "./cinema/useEntrance";
import styles from "./AboutChapter.module.css";

const PORTRAIT="/work-media/about-portrait.jpeg";
const HAS_PORTRAIT=process.env.NEXT_PUBLIC_ABOUT_PORTRAIT==="true";

export default function AboutChapter(){
 const entrance=useEntrance();
 const [unavailable,setUnavailable]=useState(!HAS_PORTRAIT);
 return <section id="about" tabIndex={-1} aria-labelledby="about-title" className={`editorial-about ${styles.chapter}`} data-about-redesign="r05-05a-portrait">
  <div className={styles.edition}><span>About</span><span>Maple, Ontario, Canada</span></div>
  <div className={styles.opening} data-portrait-unavailable={unavailable} ref={entrance}>
   <div className={styles.introduction}>
    <h2 id="about-title">Stefan<br/>Saladino<span>.</span></h2>
    <p className={styles.role}>Full-stack developer.<br/>Founder of <a href="https://boomerautomation.com/" target="_blank" rel="noreferrer" data-analytics-event="client_site_visit" data-analytics-label="Boomer Automation">Boomer Automation</a>.</p>
    <p className={styles.lede}>I build websites and software, from the experience you see to the systems that make it work.</p>
    <div className={styles.links}><a href="/resume">View résumé</a><a href="#contact">Get in touch</a></div>
   </div>
   {!unavailable&&<figure className={styles.portrait}>
    <img src={PORTRAIT} alt="Stefan Saladino standing at a coastal overlook at sunset" width={1152} height={1536} loading="lazy" decoding="async" onError={()=>setUnavailable(true)}/>
   </figure>}
  </div>
  <div id="capabilities" tabIndex={-1} className={styles.story}>
   <div className={`about-credit ${styles.storyLead}`}>
    <p className={styles.label}>A different path into software</p>
    <h3>I've always liked<br/>building things<span>.</span></h3>
   </div>
   <div className={styles.storyBody}>
    <p>Before software, I led insulation crews. The trades taught me to take ownership of the work, solve problems as they arise and see a job through to the end.</p>
    <p>Today, I bring that approach to full-stack development: designing interfaces, writing application logic and building the data systems underneath. I work primarily with TypeScript, React, Node.js and PostgreSQL.</p>
    <p>Through Boomer Automation and my own software projects, I get to combine creative design with engineering. I want the finished product to feel considered, whether someone is seeing it for the first time or relying on it every day.</p>
   </div>
  </div>
 </section>;
}
