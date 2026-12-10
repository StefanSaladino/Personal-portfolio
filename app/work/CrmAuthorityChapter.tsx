"use client";

import { useState } from "react";
import { CaseSection } from "./CaseStudyPrimitives";
import styles from "./CrmAuthorityChapter.module.css";

const ROLES = [
  { id: "platform", name: "Platform owner", scope: "Platform-level role", description: "The platform-level distinction sits above the organization-specific roles. Its authorized operations are determined by the platform's policy." },
  { id: "owner", name: "Organization owner", scope: "Organization-level ownership", description: "Ownership is defined in the context of an organization. The role is evaluated together with the organization's boundary." },
  { id: "admin", name: "Administrator", scope: "Organization-level administration", description: "An administrative role is distinct from ownership and ordinary membership. The authorized actions depend on the role policy within the relevant organization." },
  { id: "member", name: "Member", scope: "Organization-level membership", description: "Membership provides a separate role for ordinary workflows. Authentication, organization scope and the applicable role policy determine the allowed actions." },
] as const;
type RoleId = typeof ROLES[number]["id"];

function AuthoritySculpture({ selected }: { selected: RoleId }) {
  return (
    <svg className={styles.sculpture} viewBox="0 0 680 620" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="authority-face" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#35383e"/><stop offset=".46" stopColor="#17191d"/><stop offset="1" stopColor="#292a2d"/>
        </linearGradient>
        <linearGradient id="authority-edge" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#303238"/><stop offset="1" stopColor="#0d0e11"/>
        </linearGradient>
        <linearGradient id="authority-gold" x1="0" y1="0" x2="1" y2="0">
          <stop stopColor="#8c6f4c"/><stop offset=".65" stopColor="#e4bc89"/><stop offset="1" stopColor="#ffdb9e"/>
        </linearGradient>
        <radialGradient id="authority-floor"><stop stopColor="#755635" stopOpacity=".23"/><stop offset="1" stopColor="#755635" stopOpacity="0"/></radialGradient>
      </defs>
      <ellipse cx="340" cy="547" rx="300" ry="65" fill="url(#authority-floor)"/>
      <path d="M340 37 V545" stroke="#535155" strokeDasharray="3 10" fill="none"/>
      <path d="M70 215 H45 V530 H70" fill="none" stroke="#88817a" strokeWidth="1.2" strokeDasharray="4 6"/>
      <path d="M610 215 H635 V530 H610" fill="none" stroke="#88817a" strokeWidth="1.2" strokeDasharray="4 6"/>
      {[...ROLES].reverse().map(role=>{
        const i=ROLES.findIndex(item=>item.id===role.id);
        const y=[52,227,344,461][i];
        const active=selected===role.id;
        return (
          <g key={role.id} transform={`translate(82 ${y})`} className={styles.level} data-active={active} data-role-level={role.id}>
            <path className={styles.activeHalo} d="M-12 37 L190 -14 L527 53 L325 105Z" fill="#bb8b50" fillOpacity=".1" stroke="#e4bc89" strokeDasharray="3 7"/>
            <path className={styles.plateFace} d="M0 40 L190 0 L516 56 L326 97Z" fill="url(#authority-face)"/>
            <path className={styles.plateEdge} d="M0 40 L326 97 L516 56 V78 L326 119 L0 62Z" fill="url(#authority-edge)"/>
            <path className={styles.seam} d="M0 40 L326 97 L516 56" fill="none"/>
            <path className={styles.highlight} d="M0 40 L326 97 L516 56 V78 L326 119 L0 62Z" fill="none" stroke="url(#authority-gold)" strokeWidth="2.1"/>
            <circle cx="326" cy="106" r="3.5" className={styles.indicator}/>
          </g>
        );
      })}
    </svg>
  );
}

export default function CrmAuthorityChapter() {
  const [selected,setSelected]=useState<RoleId>("owner");
  const active=ROLES.find(role=>role.id===selected)!;
  return (
    <CaseSection id="authorization" className={styles.chapter} labelledBy="authorization-heading">
      <header className={styles.heading}>
        <p className="section-index">Architecture / Authorization</p>
        <h2 id="authorization-heading">Four levels<br/>of authority.</h2>
        <p className={styles.lede}>An organization boundary establishes where a request belongs. A role establishes which policy applies. Both are part of the CRM's authorization design.</p>
      </header>
      <div className={styles.exhibit} data-crm-authority="r04-06" data-active-role={selected}>
        <figure className={styles.artwork}>
          <div className={styles.artworkLabel}><span>Authority structure</span><span>04 distinct roles</span></div>
          <AuthoritySculpture selected={selected}/>
          <figcaption>Conceptual role hierarchy. The separated upper plate represents the platform-level role; the three lower plates represent organization-level roles. Highlighting a plate does not grant access or demonstrate actual permissions.</figcaption>
        </figure>
        <div className={styles.inspector}>
          <p className={styles.controlLabel}>Examine a role</p>
          <div role="group" aria-label="Select conceptual role" className={styles.roleList}>
            {ROLES.map((role,i)=>(
              <button key={role.id} type="button" className={styles.roleButton} aria-pressed={selected===role.id} onClick={()=>setSelected(role.id)}>
                <span className={styles.ordinal}>{String(i+1).padStart(2,"0")}</span>
                <span className={styles.roleText}><strong>{role.name}</strong><small>{role.scope}</small></span>
                <span className={styles.dot} aria-hidden="true"/>
              </button>
            ))}
          </div>
          <div className={styles.detail} role="status" aria-live="polite" aria-atomic="true">
            <p className={styles.controlLabel}>Selected role</p>
            <h3>{active.name}</h3>
            <p>{active.description}</p>
          </div>
        </div>
      </div>
      <div className={styles.boundaries}>
        <p className="section-index">The engineering principle</p>
        <h3>Identity alone is not authorization.</h3>
        <p>The architecture distinguishes authentication, organization scope and role-based authorization. Validation, audit records and regression tests support the design. The exact action-level permission matrix remains outside this public case study.</p>
      </div>
    </CaseSection>
  );
}
