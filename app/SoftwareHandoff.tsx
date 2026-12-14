"use client";

import { useEffect, useRef } from "react";
import { handoffFrame } from "./handoff-motion.mjs";
import { cases } from "./projects";

export default function SoftwareHandoff() {
  const track = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = track.current;
    const screen = stage.current;
    if (!root || !screen) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const compact = window.matchMedia("(max-width: 760px), (max-aspect-ratio: 4/5), (max-height: 550px)");
    let visible = true, frame = 0, alive = true;
    const draw = () => {
      frame = 0;
      if (!alive || !visible || document.hidden || reduced.matches) return;
      const rect = root.getBoundingClientRect();
      const run = Math.max(1, root.offsetHeight - screen.offsetHeight);
      const start = Math.min(240, window.innerHeight * .28);
      const p = compact.matches
        ? (window.innerHeight * .9 - rect.top) / Math.max(1, window.innerHeight * .64)
        : (start - rect.top) / (run + start);
      const state = handoffFrame(p);
      screen.style.setProperty("--gate", String(state.gate));
      screen.style.setProperty("--exposure", String(state.exposure));
      screen.style.setProperty("--settle", String(state.settle));
    };
    const request = () => {
      if (!frame && alive && visible && !document.hidden && !reduced.matches )
        frame = requestAnimationFrame(draw);
    };
    const reset = () => {
      cancelAnimationFrame(frame); frame = 0;
      screen.style.removeProperty("--gate");
      screen.style.removeProperty("--exposure");
      screen.style.removeProperty("--settle");
      root.removeAttribute("data-motion");
    };
    const policy = () => {
      reset();
      if (!reduced.matches) {
        root.setAttribute("data-motion", "true");
        draw();
      }
    };
    const observe = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) request();
      else { cancelAnimationFrame(frame); frame = 0; }
    }, { rootMargin: "30% 0px" });
    const resize = new ResizeObserver(request);
    observe.observe(root);
    resize.observe(root);
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request, { passive: true });
    document.addEventListener("visibilitychange", request);
    reduced.addEventListener("change", policy);
    compact.addEventListener("change", policy);
    policy();
    return () => {
      alive = false; reset(); observe.disconnect(); resize.disconnect();
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      document.removeEventListener("visibilitychange", request);
      reduced.removeEventListener("change", policy);
      compact.removeEventListener("change", policy);
    };
  }, []);

  return (
    <div className="software-handoff" ref={track} data-handoff="film-gate" data-revision="r02-mobile">
      <div className="handoff-stage" ref={stage}>
        <div className="handoff-paper">
          <div className="chapter-lead">
            <p className="eyebrow">Behind the interfaces</p>
            <h2 id="software-title">The work beneath<br />the surface<span>.</span></h2>
            <p>Design is only the part you see. Explore the products, rules and systems behind the experience.</p>
          </div>
          <details className="software-route-disclosure">
            <summary>Browse case studies <span aria-hidden="true" className="route-toggle"></span></summary>
            <nav className="software-route-index" aria-label="Direct links to software case studies">
            <ul>{cases.map(([name, , slug]) => <li key={slug}><a href={`/work/${slug}/`} data-analytics-event="case_study_open" data-analytics-label={name}>{name}</a></li>)}</ul>
            </nav>
          </details>
        </div>
        <div className="handoff-gate gate-top" aria-hidden="true"><span className="gate-perforations" /></div>
        <div className="handoff-gate gate-bottom" aria-hidden="true"><span className="gate-perforations" /></div>
      </div>
    </div>
  );
}
