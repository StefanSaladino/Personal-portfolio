/* eslint-disable @next/next/no-html-link-for-pages, @next/next/no-img-element */
import {useEntrance} from "../cinema/useEntrance";
import { CaseSection } from "./CaseStudyPrimitives";
import styles from "./CollabClosing.module.css";

const WORKOUT = "/projects/top-set-active-workout.jpeg";
const GYM = "/software-media/top-set/gym.jpg";

/** The outgoing story and incoming project share a normal-flow editorial transition. */
export default function CollabClosing({href,label}:{href:string;label:string}) {
  const entrance=useEntrance();
  return <div className={styles.sequence} data-collab-closing="r04-24">
    <CaseSection id="project-notes" className={styles.epilogue} labelledBy="notes-heading">
      <div className={styles.edition}><span>Closing notes / Collaborative PWA</span><span>Product design · Engineering</span></div>
      <div className={styles.finalCopy}>
        <h2 id="notes-heading">A little more together.<br/><em>A little more private.</em></h2>
        <p>Two people can share plans, ideas and everyday rituals without giving up ownership of the things that belong to them. The engineering is there to make that distinction feel effortless.</p>
      </div>
      <p className={styles.signoff}>Built around the relationship, not the technology.</p>
    </CaseSection>

    <CaseSection className={styles.handoff} labelledBy="next-heading">
      <div ref={entrance} className={styles.frame} data-topset-handoff="r04-24">
        <div className={styles.atmosphere} aria-hidden="true">
          <div className={styles.gym}>
            <img src={GYM} alt="" loading="lazy" decoding="async" onError={event=>{event.currentTarget.hidden=true;}}/>
          </div>
          <div className={styles.wash}/>
        </div>
        <div className={styles.stage}>
          <div className={styles.copy}>
            <p className={styles.kicker}>Next case study / Top Set</p>
            <h2 id="next-heading">Progress is<br/>personal.</h2>
            <p>From keeping a life together to keeping track of every rep. A lifting-first fitness PWA built for the work that happens between sets.</p>
            <a href={href} data-analytics-event="case_study_open" data-analytics-label={label} className={styles.link}>
              <strong>{label}</strong><span>Explore the case study</span>
            </a>
          </div>
          <figure className={styles.product}>
            <div className={styles.capture}>
              <img src={WORKOUT} alt="Original Top Set active workout screen, showing a barbell bench press set with weight and repetitions" width={1007} height={2047} loading="lazy" decoding="async"/>
            </div>
            <figcaption>Original product capture / Active lift</figcaption>
          </figure>
        </div>
        <div className={styles.credits}><span>Mobile-first fitness PWA</span><span>Gym photograph / Pexels · Existing project asset</span></div>
      </div>
    </CaseSection>
  </div>;
}
