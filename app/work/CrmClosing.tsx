/* eslint-disable @next/next/no-html-link-for-pages, @next/next/no-img-element */
import { CaseSection } from "./CaseStudyPrimitives";
import styles from "./CrmClosing.module.css";
const STADIUM="/software-media/derby/stadium-master.webp";
export default function CrmClosing({href,label}:{href:string;label:string}) {
  return (
    <CaseSection className={styles.closing} labelledBy="next-heading">
      <div className={styles.frame} data-crm-closing="r04-09">
        <div className={styles.scene} aria-hidden="true">
          <div className={styles.graphite}>
            <img src="/software-media/crm/monolith-master.webp" width={1672} height={940} alt="" loading="lazy" decoding="async"/>
          </div>
          <div className={styles.stadium}>
            <img src={STADIUM} width={1672} height={941} alt="" loading="lazy" decoding="async" onError={event=>{event.currentTarget.hidden=true;}}/>
          </div>
        </div>
        <div className={styles.copy}>
          <p className="section-index">Next case study / 02</p>
          <h2 id="next-heading">Under the<br/>floodlights.</h2>
          <p>From a private commercial platform to a real-time browser baseball game.</p>
          <a href={href} data-analytics-event="case_study_open" data-analytics-label={label} className={styles.projectLink}>
            <span>{label}</span><small>Read case study</small>
          </a>
        </div>
        <div className={styles.credits}><span>Creative engineering / React · Phaser · TypeScript</span><span>Conceptual stadium artwork</span></div>
      </div>
    </CaseSection>
  );
}
