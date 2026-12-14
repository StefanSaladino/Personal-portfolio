"use client";
/* eslint-disable @next/next/no-img-element */
import {useState} from "react";
import {useEntrance} from "./cinema/useEntrance";
import styles from "./AboutChapter.module.css";

const PORTRAIT="/work-media/about-portrait.jpeg";
// Resolved at build time to avoid a missing-image request or a large layout shift.
const HAS_PORTRAIT=process.env.NEXT_PUBLIC_ABOUT_PORTRAIT==="true";

export default function AboutChapter(){
 const entrance=useEntrance(), storyEntrance=useEntrance();
 const [unavailable,setUnavailable]=useState(!HAS_PORTRAIT);
 return <section id="about" tabIndex={-1} aria-labelledby="about-title" className={`editorial-about ${styles.chapter}`} data-about-redesign="r05-05a-polish">
  <div className={styles.portraitAct}>
   <div className={styles.edition}><span>Behind the work</span><span>Maple, Ontario, Canada</span></div>
   <div className={styles.opening} data-portrait-unavailable={unavailable} ref={entrance}>
    <div className={styles.introduction}>
     <p className={styles.eyebrow}>A little about me</p>
     <h2 id="about-title">I've always liked<br className={styles.desktopBreak}/> building <em>things<span>.</span></em></h2>
     <p className={styles.name}>Stefan Saladino</p>
     <p className={styles.lede}>Full-stack developer and founder of <a href="https://boomerautomation.com/" target="_blank" rel="noreferrer" data-analytics-event="client_site_visit" data-analytics-label="Boomer Automation">Boomer Automation</a>.</p>
     <div className={styles.openingLinks}><a href="#capabilities">My background</a><a href="/resume">View résumé</a></div>
    </div>
    {!unavailable&&<figure className={styles.portrait}>
     <img src={PORTRAIT} alt="Stefan Saladino standing at a coastal overlook at sunset" width={1152} height={1536} loading="lazy" decoding="async" onError={()=>setUnavailable(true)}/>
     <figcaption><span>Stefan Saladino</span><span>Personal photograph</span></figcaption>
    </figure>}
   </div>
  </div>
  <div className={styles.story} id="capabilities" tabIndex={-1}>
   <div className={`about-credit ${styles.storyLead}`} ref={storyEntrance}>
    <p className={styles.kicker}>Where it started</p>
    <h3>Before the screen,<br/>there was the <em>job site.</em></h3>
    <p>Before software, I led insulation crews. Working in the trades taught me to take responsibility for the plan, the execution and the result. When something didn't fit, we had to figure out why and make it work.</p>
   </div>
   <div className={styles.storyBody}>
    <p className={styles.kicker}>Where I am now</p>
    <h3>Still building.<br/>Just a different set of tools.</h3>
    <p>At Boomer Automation, I design and develop websites. My software work goes deeper: business tools, a baseball game, a private collaboration app and a fitness tracker. I’m drawn to projects where the experience depends on getting the engineering right.</p>
    <p>I work primarily with TypeScript, React, Node.js and PostgreSQL, from the first design decision to the systems that keep a product running.</p>
    <a className={styles.textLink} href="/#software">Explore my software work</a>
   </div>
  </div>
  <div className={styles.philosophy}>
   <div className={styles.philosophyLabel}><span>My approach</span><span>Design &amp; engineering</span></div>
   <div className={styles.philosophyCopy}>
    <p className={styles.statement}>I like to see<br/>things through<span>.</span></p>
    <p className={styles.explanation}>I care about how a page moves, how an application behaves when something goes wrong, and whether the next person can understand the code.</p>
    <div className={styles.signoff}><a href="/resume">View résumé</a><a href="#contact">Get in touch</a></div>
   </div>
  </div>
 </section>;
}
