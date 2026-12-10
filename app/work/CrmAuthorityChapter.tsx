/* eslint-disable @next/next/no-img-element */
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
    <div className={styles.sculpture} data-photo-role={selected} aria-hidden="true">
      <img className={styles.photoBase} src="/software-media/crm/authority.webp" width={886} height={442} alt="" loading="lazy" decoding="async"/>
      <img className={styles.photoFocus} src="/software-media/crm/authority.webp" width={886} height={442} alt="" loading="lazy" decoding="async"/>
    </div>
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
