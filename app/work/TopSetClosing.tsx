/* eslint-disable @next/next/no-img-element, @next/next/no-html-link-for-pages */
import {useEntrance} from "../cinema/useEntrance";
import {CaseSection} from "./CaseStudyPrimitives";
import styles from "./TopSetClosing.module.css";

const GYM="/software-media/top-set/gym.jpg";

/** A photographic bookend and a native return to the software exhibition. */
export default function TopSetClosing({href,label}:{href:string;label:string}){
 const entrance=useEntrance();
 return <div className={styles.sequence} data-topset-closing="r04-32">
  <CaseSection id="project-notes" className={styles.epilogue} labelledBy="notes-heading">
   <div ref={entrance} className={styles.frame}>
    <div className={styles.atmosphere} aria-hidden="true">
     <img src={GYM} alt="" loading="lazy" decoding="async" onError={event=>{event.currentTarget.hidden=true;}}/>
     <div className={styles.shade}/>
    </div>
    <div className={styles.edition}><span>Top Set / Closing notes</span><span>Published fitness PWA</span></div>
    <div className={styles.statement}>
     <h2 id="notes-heading">The work is yours.<br/><em>Make it count.</em></h2>
     <p>Progress belongs to the person putting in the work. The software should remember the details, respect the boundaries and make the next session easier to pick up.</p>
    </div>
    <div className={styles.signoff}><span>Built for the next workout.</span><span>Training photograph / Pexels · Existing project asset</span></div>
   </div>
  </CaseSection>
  <CaseSection className={styles.returnSection} labelledBy="next-heading">
   <p className={styles.label}>End of the software exhibition</p>
   <div className={styles.returnCopy}>
    <div>
     <h2 id="next-heading">Different products.<br/>The same care.</h2>
     <p>From business operations and a baseball simulation to private collaboration and training, each project starts with a different problem. The work is in making the experience and the engineering belong together.</p>
    </div>
    <div className={styles.returnActions}>
     <a href={href} data-analytics-event="case_study_open" data-analytics-label={label}>{label}</a>
     <a href="/#contact">Get in touch</a>
    </div>
   </div>
  </CaseSection>
 </div>;
}
