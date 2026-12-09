"use client";

import { useEffect, useRef, useState } from "react";
import { accessExample } from "./crm-demo.mjs";
import styles from "./CrmExperience.module.css";

const layers = [
  { title: "Client workspace", short: "Workspace", stack: "React · TypeScript", detail: "Leads, appointments, tasks and websites share a single workspace. The interface presents the tools available to the signed-in user." },
  { title: "Permission boundary", short: "Permissions", stack: "Fastify · authorization", detail: "Requests are scoped to an organization and checked against the user's role before protected operations run. The interface is not the security boundary." },
  { title: "Website intelligence", short: "Intelligence", stack: "Domain workflows", detail: "Website audits and issue tracking sit alongside ordinary CRM workflows, so findings can be followed up inside the same client workspace." },
  { title: "Data foundation", short: "Data", stack: "Prisma · PostgreSQL", detail: "The data model keeps client organization records separate while supporting the platform's shared workflows." },
] as const;

export default function CrmExperience() {
  const root = useRef<HTMLElement>(null);
  const [expanded, setExpanded] = useState(true);
  const [active, setActive] = useState(0);
  const [sameOrg, setSameOrg] = useState(true);
  const [roleAllowed, setRoleAllowed] = useState(true);
  const result = accessExample(sameOrg, roleAllowed);
  useEffect(() => {
    const el = root.current;
    if (!el || typeof IntersectionObserver === "undefined" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Only animate the first arrival; the manual control remains reversible.
    let cancelled = false;
    const observer = new IntersectionObserver(([entry]) => {
      if (cancelled || !entry.isIntersecting) return;
      setExpanded(true);
      observer.disconnect();
    }, { threshold: .22 });
    setExpanded(false);
    observer.observe(el);
    return () => { cancelled = true; observer.disconnect(); };
  }, []);
  const inspect = (index: number) => { setActive(index); setExpanded(true); };
  return (
    <article className={"study-boomer-automation-crm " + styles.chapter} ref={root} aria-labelledby="crm-experience-title" data-experience="crm-layers">
      <div className={styles.heading}>
        <div><p className="eyebrow">Software / Private commercial platform</p><h3 id="crm-experience-title">Boomer<br />Automation CRM<span>.</span></h3></div>
        <p>A workspace for client operations and website intelligence, built around the isolation of each organization's data.</p>
      </div>
      <div className={styles.instrument}>
        <div className={styles.instrumentBar}>
          <p><span className={styles.statusLight} /> System cutaway</p>
          <button type="button" className={styles.explode} aria-pressed={expanded} onClick={() => setExpanded(v => !v)}>{expanded ? "Assemble layers" : "Separate layers"}</button>
        </div>
        <div className={styles.scene} data-expanded={expanded} data-active={active} aria-hidden="true">
          {layers.map((layer, i) => (
            <div className={styles.plane} key={layer.title} data-layer={i} data-selected={active === i}>
              <div className={styles.planeCopy}><span>{layer.stack}</span><strong>{layer.title}</strong></div>
              <div className={styles.planeArt}>
                {i === 0 && <div className={styles.workspace}><i /><div><b>Leads</b><b>Tasks</b><b>Websites</b></div></div>}
                {i === 1 && <div className={styles.boundary}><span>Identity</span><span>Role</span><span>Organization</span></div>}
                {i === 2 && <div className={styles.intelligence}><span>Audit</span><i /><span>Issues</span></div>}
                {i === 3 && <div className={styles.storage}><span>Client A</span><span>Client B</span></div>}
              </div>
            </div>
          ))}
        </div>
        <p className={styles.disclaimer}>Illustrative system cutaway. Not a live CRM or a screenshot of private client data.</p>
        <div className={styles.selectors} role="group" aria-label="Inspect an architecture layer">
          {layers.map((layer, i) => <button type="button" key={layer.title} aria-pressed={active === i} onClick={() => inspect(i)}>{layer.short}</button>)}
        </div>
        <div className={styles.inspection} aria-live="polite" aria-atomic="true">
          <p className={styles.tech}>{layers[active].stack}</p><h4>{layers[active].title}</h4><p>{layers[active].detail}</p>
        </div>
        <div className={styles.access}>
          <div><h4>Try the permission boundary</h4><p>A simplified local example of an authenticated request. Change its organization and role authorization to see the result.</p></div>
          <div className={styles.accessControls}>
            <label>Record ownership<select value={sameOrg ? "same" : "other"} onChange={e => {setSameOrg(e.target.value === "same");inspect(1);}}><option value="same">Same organization</option><option value="other">Different organization</option></select></label>
            <label>Role authorization<select value={roleAllowed ? "yes" : "no"} onChange={e => {setRoleAllowed(e.target.value === "yes");inspect(1);}}><option value="yes">Action permitted</option><option value="no">Action not permitted</option></select></label>
          </div>
          <div className={styles.result} data-allowed={result.allowed} role="status"><strong>{result.allowed ? "Request permitted" : "Request denied"}</strong><span>{result.reason}</span></div>
        </div>
      </div>
      <a className={styles.caseLink} href="/work/boomer-automation-crm/" data-analytics-event="case_study_open" data-analytics-label="Boomer Automation CRM">Read the full case study</a>
    </article>
  );
}
