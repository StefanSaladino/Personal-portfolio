"use client";
/* eslint-disable @next/next/no-img-element */
import { CaseSection } from "./CaseStudyPrimitives";
import type { CaseStudyData } from "./CaseStudy";
import styles from "./TopSetHero.module.css";

const GYM = "/software-media/top-set/gym.jpg";
const CAPTURE = "/projects/top-set-active-workout.jpeg";

/** Real product evidence, with a quiet photographic context instead of stock playback. */
export default function TopSetHero({data}:{data:Pick<CaseStudyData,"title"|"accent"|"imageSrc"|"imageAlt">}) {
  return <CaseSection className={styles.hero} labelledBy="case-title">
    <div className={styles.sequence} data-topset-case-hero="r04-25">
      <div className={styles.frame} data-media="still">
        <div className={styles.visual} aria-hidden="true">
          <img className={styles.poster} src={GYM} alt="" loading="eager" decoding="async" fetchPriority="high" onError={event=>{event.currentTarget.hidden=true;}}/>
          <div className={styles.shade}/>
        </div>
        <div className={styles.topline}><span>Published product / Fitness PWA</span><span>Designed for the gym</span></div>
        <div className={styles.titleBlock}>
          <h1 id="case-title"><span>{data.title}</span>{" "}<em>{data.accent}</em></h1>
          <p className={styles.tagline}>The work behind the weight.</p>
          <p className={styles.lede}>A lifting-first workout tracker for the effort that happens between one set and the next.</p>
        </div>
        <div className={styles.filmBar}><span>Gym photograph / Pexels</span></div>
      </div>
      <div className={styles.bridge}>
        <figure className={styles.evidence}>
          <img src={data.imageSrc||CAPTURE} alt={data.imageAlt||"Original Top Set active workout capture"} width={1007} height={2047} loading="lazy" decoding="async"/>
          <figcaption>Active lift / Original application capture</figcaption>
        </figure>
        <div className={styles.bridgeCopy}>
          <p className={styles.kicker}>From training floor to application</p>
          <h2>Put in the work.<br/>Make it count.</h2>
          <p>Log the session, recover it after interruptions, and follow progress over time. The product is built around the workout itself, not a feed.</p>
          <a href="#overview">Explore the project</a>
        </div>
        <p className={styles.note}>Gym photograph is illustrative. The active-workout screenshot is an original application capture.</p>
      </div>
    </div>
  </CaseSection>;
}
