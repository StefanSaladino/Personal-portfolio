"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { mountCinema } from "./cinema/lifecycle.mjs";
import styles from "./CrmScene.module.css";

export default function CrmScene() {
  const track = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root=track.current, screen=stage.current, surface=canvas.current;
    if(!root||!screen||!surface)return;
    return mountCinema([{
      track:root,stage:screen,
      async create({signal}){
        const {createCrmRenderer}=await import("./cinema/crm-renderer.mjs");
        if(signal.aborted)throw new Error("Scene cancelled");
        return createCrmRenderer(surface);
      }
    }]);
  },[]);

  return (
    <section ref={track} className={styles.track+" study-boomer-automation-crm"} aria-labelledby="crm-scene-title" data-scene="crm" data-revision="r03-04">
      <div ref={stage} className={styles.stage}>
        <div className={styles.fallback} aria-hidden="true">
          <div className={styles.object}>
            {Array.from({length:6},(_,i)=><span key={i} style={{"--layer":i} as CSSProperties}/>)}
          </div>
        </div>
        <canvas ref={canvas} className={styles.canvas} aria-hidden="true"/>
        <div className={styles.editorial}>
          <p className={styles.eyebrow}>Software / 01</p>
          <h3 id="crm-scene-title">Boomer{" "}<br/>Automation<br/>CRM<span>.</span></h3>
          <p className={styles.description}>A private platform for client relationships, website intelligence and permission-aware workflows.</p>
          <a className={styles.link} href="/work/boomer-automation-crm/" data-analytics-event="case_study_open" data-analytics-label="Boomer Automation CRM">Read case study</a>
        </div>
        <p className={styles.caption}>Conceptual architecture · Private product</p>
      </div>
    </section>
  );
}
