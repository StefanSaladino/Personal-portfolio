/* eslint-disable @next/next/no-html-link-for-pages, @next/next/no-img-element */
import { CaseSection } from "./CaseStudyPrimitives";
import styles from "./CrmClosing.module.css";
const BASEBALL="https://cdn.stocksnap.io/img-thumbs/960w/baseball-ball_TXQJEEV01S.jpg";
export default function CrmClosing({href,label}:{href:string;label:string}) {
  return (
    <CaseSection className={styles.closing} labelledBy="next-heading">
      <div className={styles.frame} data-crm-closing="r04-09">
        <div className={styles.scene} aria-hidden="true">
          <div className={styles.graphite}>
            <img src="/software-media/crm/monolith-master.webp" width={1672} height={940} alt="" loading="lazy" decoding="async"/>
          </div>
          <div className={styles.stadium}>
            {["left","right"].map(side=><div key={side} className={styles.lamps} data-side={side}>{Array.from({length:6},(_,i)=><i key={i}/>)}</div>)}
            <svg className={styles.field} viewBox="0 0 600 240" preserveAspectRatio="xMidYMax slice" focusable="false">
              <path d="M0 104 Q300 -44 600 104 V240 H0Z" fill="#101e24" stroke="#324047"/>
              <path d="M0 114 Q300 -18 600 114 M0 130 Q300 10 600 130 M0 146 Q300 35 600 146" fill="none" stroke="#3c494d" strokeOpacity=".55"/>
              <path d="M0 168 Q300 92 600 168 V240 H0Z" fill="#152522"/>
              <path d="M300 179 L404 240 H196Z M300 179 V240" fill="none" stroke="#8a927e" strokeOpacity=".65"/>
            </svg>
            <img className={styles.ball} src={BASEBALL} width={960} height={638} alt="" loading="lazy" decoding="async" referrerPolicy="no-referrer" onError={event=>{event.currentTarget.hidden=true;}}/>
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
        <div className={styles.credits}><span>Creative engineering / React · Phaser · TypeScript</span><span>Conceptual stadium lighting · Baseball photograph</span></div>
      </div>
    </CaseSection>
  );
}
