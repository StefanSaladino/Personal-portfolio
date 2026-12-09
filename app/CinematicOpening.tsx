/* eslint-disable @next/next/no-img-element */
"use client";

import { useEffect, useRef } from "react";
import styles from "./CinematicOpening.module.css";

export default function CinematicOpening() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    let frame = 0, x = 0, y = 0, tx = 0, ty = 0, progress = 0, targetProgress = 0;
    let visible = true;
    const reset = () => {
      x = y = tx = ty = progress = targetProgress = 0;
      el.style.setProperty("--opening-x", "0");
      el.style.setProperty("--opening-y", "0");
      el.style.setProperty("--opening-progress", "0");
    };
    const tick = () => {
      frame = 0;
      if (reduce.matches || !visible || document.hidden) return;
      x += (tx-x)*.16; y += (ty-y)*.16; progress += (targetProgress-progress)*.22;
      el.style.setProperty("--opening-x", x.toFixed(4));
      el.style.setProperty("--opening-y", y.toFixed(4));
      el.style.setProperty("--opening-progress", progress.toFixed(4));
      if (Math.abs(x-tx)+Math.abs(y-ty)+Math.abs(progress-targetProgress)>.001) schedule();
    };
    const schedule = () => { if (!frame && !reduce.matches && visible && !document.hidden) frame = requestAnimationFrame(tick); };
    const scroll = () => {
      targetProgress = Math.max(0,Math.min(1,-el.getBoundingClientRect().top / Math.max(1,el.clientHeight)));
      schedule();
    };
    const move = (event: PointerEvent) => {
      if (!fine.matches || reduce.matches || event.pointerType === "touch") return;
      const b = el.getBoundingClientRect();
      tx = Math.max(-1,Math.min(1,(event.clientX-b.left)/b.width*2-1));
      ty = Math.max(-1,Math.min(1,(event.clientY-b.top)/b.height*2-1));
      schedule();
    };
    const leave = () => { tx=ty=0; schedule(); };
    const policy = () => { cancelAnimationFrame(frame); frame=0; if (reduce.matches) reset(); else scroll(); };
    const visibility = () => { if(document.hidden){cancelAnimationFrame(frame);frame=0;} else scroll(); };
    const observer = new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible)scroll();else{cancelAnimationFrame(frame);frame=0;}});
    observer.observe(el);
    window.addEventListener("scroll",scroll,{passive:true});
    window.addEventListener("resize",scroll,{passive:true});
    el.addEventListener("pointermove",move,{passive:true});
    el.addEventListener("pointerleave",leave);
    reduce.addEventListener("change",policy);
    fine.addEventListener("change",leave);
    document.addEventListener("visibilitychange",visibility);
    policy();
    return () => {
      cancelAnimationFrame(frame); observer.disconnect();
      window.removeEventListener("scroll",scroll);window.removeEventListener("resize",scroll);
      el.removeEventListener("pointermove",move);el.removeEventListener("pointerleave",leave);
      reduce.removeEventListener("change",policy);fine.removeEventListener("change",leave);
      document.removeEventListener("visibilitychange",visibility);
    };
  }, []);

  return (
    <section className={styles.opening} id="top" ref={root} aria-labelledby="opening-title">
      <div className={styles.stage}>
        <div className={styles.ambient} aria-hidden="true" />
        <h1 id="opening-title" className={styles.name}>
          <span>Stefan</span><span>Saladino</span>
        </h1>
        <div className={styles.portrait} aria-hidden="true">
          <img src="/portraits/stefan-face.webp" width={360} height={463} alt="" fetchPriority="high" decoding="async" />
        </div>
        <div className={styles.copy}>
          <p className={styles.statement}>I build what I imagine.</p>
          <p className={styles.role}>Software engineer. Founder. Creative technologist.</p>
          <a className={styles.cta} href="#work">Explore my work <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
        </div>
        <a className={styles.scroll} href="#work" aria-label="Scroll to selected work"><span aria-hidden="true">↓</span></a>
      </div>
    </section>
  );
}
