/* eslint-disable @next/next/no-img-element */
"use client";

import { useEffect, useRef, useState } from "react";
import { pitchFrame, swingResult } from "./derby-demo.mjs";
import styles from "./DerbyExperience.module.css";

type Phase = "ready" | "pitch" | "hit" | "miss" | "product";
const PITCH_MS = 1900;
const FLIGHT_MS = 1050;

export default function DerbyExperience() {
  const [phase, setPhase] = useState<Phase>("ready");
  const [reduced, setReduced] = useState(false);
  const [message, setMessage] = useState("Start a pitch, then swing when the ball reaches the plate.");
  const field = useRef<HTMLElement>(null);
  const state = useRef<Phase>("ready");
  const started = useRef(0);
  const animation = useRef(0);
  const progress = useRef(0);
  const reducedRef = useRef(false);

  const change = (next: Phase) => { state.current = next; setPhase(next); };
  const stop = () => { cancelAnimationFrame(animation.current); animation.current = 0; };
  const paint = (p: number) => {
    const el = field.current;
    if (!el) return;
    const f = pitchFrame(p);
    el.style.setProperty("--ball-x", f.x + "%");
    el.style.setProperty("--ball-y", f.y + "%");
    el.style.setProperty("--ball-scale", String(f.scale));
    el.style.setProperty("--timing", (f.progress * 100) + "%");
    el.dataset.zone = String(f.inZone);
  };
  const finish = (text: string) => { stop(); change("product"); setMessage(text); };
  const reset = () => { stop(); progress.current = 0; paint(0); change("ready"); setMessage("Start a pitch, then swing when the ball reaches the plate."); };

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      reducedRef.current = media.matches;
      setReduced(media.matches);
      if (media.matches && state.current === "pitch") { stop(); progress.current = .78; paint(.78); setMessage("Pitch at the plate. Swing whenever you are ready."); }
      if (media.matches && (state.current === "hit" || state.current === "miss")) finish("Explore the actual game interface below.");
    };
    const hidden = () => {
      if (document.hidden && state.current === "pitch") reset();
      if (document.hidden && (state.current === "hit" || state.current === "miss")) finish("Explore the actual game interface below.");
    };
    sync();
    media.addEventListener("change", sync);
    document.addEventListener("visibilitychange", hidden);
    return () => { stop(); media.removeEventListener("change", sync); document.removeEventListener("visibilitychange", hidden); };
  }, []);

  const resolve = (outcome: "hit" | "early" | "late") => {
    stop();
    const contact = outcome === "hit";
    const text = contact ? "Solid contact. See how the game connects to the application." : outcome === "early" ? "Early swing. Try another pitch or explore the game." : "Late swing. Try another pitch or explore the game.";
    setMessage(text);
    if (reducedRef.current) { finish(text); return; }
    change(contact ? "hit" : "miss");
    started.current = performance.now();
    const flight = (time: number) => {
      const p = Math.min(1, (time - started.current) / FLIGHT_MS);
      field.current?.style.setProperty("--flight", String(p));
      if (p < 1) animation.current = requestAnimationFrame(flight);
      else finish(text);
    };
    animation.current = requestAnimationFrame(flight);
  };

  const pitch = () => {
    stop(); paint(0); progress.current = 0;
    field.current?.style.setProperty("--flight", "0");
    change("pitch");
    setMessage("Pitch incoming. Swing when the timing marker enters the highlighted zone.");
    if (reducedRef.current) {
      progress.current = .78; paint(.78);
      setMessage("Pitch at the plate. Swing whenever you are ready.");
      return;
    }
    started.current = performance.now();
    const tick = (time: number) => {
      const p = Math.min(1, (time - started.current) / PITCH_MS);
      progress.current = p; paint(p);
      if (p < 1) animation.current = requestAnimationFrame(tick);
      else resolve("late");
    };
    animation.current = requestAnimationFrame(tick);
  };
  const swing = () => {
    if (state.current !== "pitch") return;
    resolve(swingResult(progress.current));
  };

  return (
    <article className={styles.chapter} aria-labelledby="derby-title" data-experience="derby-pitch" ref={field} data-phase={phase}>
      <header className={styles.heading}>
        <p className="eyebrow">Software / Browser game</p>
        <h3 id="derby-title">Home Run<br/>Derby<span>.</span></h3>
        <p>One game, two worlds: a real-time Phaser runtime and a React application that share the same rules and saved player state.</p>
      </header>
      <div className={styles.cinema} data-phase={phase}>
        <div className={styles.field} aria-hidden="true">
          <div className={styles.sky}/>
          <div className={styles.lights}><i/><i/><i/></div>
          <svg viewBox="0 0 800 440" preserveAspectRatio="xMidYMax slice" className={styles.diamond}>
            <path fill="#273f31" d="M0 175Q400 85 800 175V440H0Z"/>
            <path fill="#314e39" d="M400 154L40 440H760Z"/>
            <path fill="#82684c" d="M400 190L565 335L400 440L235 335Z"/>
            <path fill="#314e39" d="M400 219L525 335L400 410L275 335Z"/>
            <path d="M400 433L65 175M400 433L735 175" stroke="#e6e0ca" strokeWidth="2" opacity=".7"/>
            <path d="M400 420l13 9-13 11-13-11zM400 184l9 7-9 8-9-8zM235 330l8 7-8 7-8-7zM565 330l8 7-8 7-8-7z" fill="#e6e0ca"/>
            <ellipse cx="400" cy="310" rx="30" ry="11" fill="#a28a69"/>
          </svg>
          <div className={styles.strikeZone}/>
          <div className={styles.ball}><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="47" fill="#f5f1df" stroke="#b6b09c" strokeWidth="2"/><path d="M17 17Q47 50 17 83M83 17Q53 50 83 83" fill="none" stroke="#b84932" strokeWidth="2.3"/><path d="M22 24l-7 3m12 7-8 3m11 8-8 1m8 9-8-1m5 11-8-3m3 13-7-3M78 24l7 3m-12 7 8 3m-11 8 8 1m-8 9 8-1m-5 11 8-3m-3 13 7-3" stroke="#b84932" strokeWidth="2" fill="none"/></svg></div>
          <span className={styles.fieldLabel}>Illustrative batting demo</span>
        </div>
        <div className={styles.reveal}>
          <img src="/projects/home-run-derby-dashboard.png" width="1900" height="951" alt="Actual Home Run Derby PWA practice setup at Oracle Park" loading="lazy" decoding="async"/>
          <p>Actual product interface <span>Practice setup · Oracle Park</span></p>
        </div>
      </div>
      <div className={styles.console}>
        <div className={styles.timing} aria-hidden="true"><div className={styles.meter}><i/><b/></div><span>Contact window</span></div>
        <p className={styles.status} role="status" aria-live="polite">{message}</p>
        <div className={styles.controls}>
          {phase === "pitch" ? <button type="button" onClick={swing} className={styles.primary}>Swing</button> : <button type="button" onClick={pitch} className={styles.primary} disabled={phase === "hit" || phase === "miss"}>{phase === "ready" ? "Start pitch" : "Play again"}</button>}
          {phase !== "product" && <button type="button" onClick={() => finish("Actual practice interface. The batting example is local and illustrative.")}>View game interface</button>}
        </div>
        {reduced && <p className={styles.note}>Reduced motion: the pitch waits at the contact window.</p>}
        <p className={styles.note}>A small portfolio demonstration, not the original game engine. No live scores or account data.</p>
      </div>
      <div className={styles.system}>
        <div><p className={styles.eyebrow}>Under the hood</p><h4>From the swing to the saved result.</h4></div>
        <div className={styles.systemNotes}>
          <div><b>React</b><p>Practice setup, player profiles and tournament interface.</p></div>
          <div><b>Phaser</b><p>Gameplay, stadiums, ball flight and animation.</p></div>
          <div><b>Shared TypeScript</b><p>Common game rules and contracts across the app and runtime.</p></div>
          <div><b>Node.js / Supabase</b><p>API and saved player progression.</p></div>
        </div>
      </div>
      <a className={styles.caseLink} href="/work/home-run-derby/" data-analytics-event="case_study_open" data-analytics-label="Home Run Derby">Read the full case study</a>
    </article>
  );
}
