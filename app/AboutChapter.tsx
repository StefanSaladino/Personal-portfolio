"use client";
/* eslint-disable @next/next/no-img-element */
import {useState} from "react";
import {useEntrance} from "./cinema/useEntrance";
import styles from "./AboutChapter.module.css";

const PORTRAIT="/work-media/about-portrait.jpeg";

export default function AboutChapter(){
 const entrance=useEntrance();
 const [unavailable,setUnavailable]=useState(false);
 return <section id="about" tabIndex={-1} aria-labelledby="about-title" className={`editorial-about ${styles.chapter}`} data-about-redesign="r05-05a">
  <div className={styles.edition}><span>About / The person behind the work</span><span>Maple, Ontario, Canada</span></div>
  <div className={styles.opening} ref={entrance}>
   <h2 id="about-title">I've always liked<br className={styles.desktopBreak}/> building things<span>.</span></h2>
   <p>I'm Stefan Saladino, a full-stack developer and the founder of <a href="https://boomerautomation.com/" target="_blank" rel="noreferrer" data-analytics-event="client_site_visit" data-analytics-label="Boomer Automation">Boomer Automation</a>.</p>
  </div>
  <div className={styles.spread} data-portrait-unavailable={unavailable}>
   {!unavailable&&<figure className={styles.portrait}>
    <img src={PORTRAIT} alt="Stefan Saladino standing at a coastal overlook at sunset" width={1152} height={1536} loading="lazy" decoding="async" onError={()=>setUnavailable(true)}/>
    <figcaption><span>Stefan Saladino</span><span>Personal photograph</span></figcaption>
   </figure>}
   <div className={styles.bio} id="capabilities">
    <div className={`about-credit ${styles.origin}`}>
     <p className={styles.kicker}>Before the screen</p>
     <h3>I learned to build on a job site.</h3>
     <p>Before software, I led insulation crews. Working in the trades taught me to take responsibility for the plan, the execution and the result. When something didn't fit, we had to figure out why and make it work.</p>
    </div>
    <div className={styles.passage}>
     <p className={styles.kicker}>What I build today</p>
     <h3>The interface and everything behind it.</h3>
     <p>At Boomer Automation, I design and develop websites. My software work goes deeper: business tools, a baseball game, a private collaboration app and a fitness tracker. I'm drawn to projects where the experience depends on getting the engineering right.</p>
     <p>I work primarily with TypeScript, React, Node.js and PostgreSQL, from the first design decision to the systems that keep a product running.</p>
    </div>
    <div className={styles.passage}>
     <p className={styles.kicker}>How I work</p>
     <h3>I like to see things through.</h3>
     <p>I care about the details people notice and the ones they never have to think about: how a page moves, how an application behaves when something goes wrong, and whether the next person can understand the code.</p>
     <a className={styles.resume} href="/resume">View résumé</a>
    </div>
   </div>
  </div>
  <div className={styles.signoff}>
   <p className={styles.kicker}>The next project</p>
   <p>There’s always something else to build.</p>
   <a href="#contact">Get in touch</a>
  </div>
 </section>;
}
