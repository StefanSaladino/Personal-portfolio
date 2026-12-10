/* eslint-disable @next/next/no-img-element */
import type { CaseStudyData } from "./CaseStudy";
import { CaseSection } from "./CaseStudyPrimitives";
import styles from "./DerbyHero.module.css";

const STADIUM="/software-media/derby/stadium-master.webp";

export default function DerbyHero({data}:{data:Pick<CaseStudyData,"index"|"kicker"|"title"|"accent"|"thesis">}) {
  return (
    <CaseSection className={`case-hero ${styles.hero}`} labelledBy="case-title">
      <div className={styles.stage} data-derby-case-hero="r04-10">
        <div className={styles.world} aria-hidden="true">
          <div className={styles.stadium}>
            <img src={STADIUM} width={1672} height={941} alt="" fetchPriority="high" decoding="async" onError={event=>{event.currentTarget.hidden=true;}}/>
          </div>
          <div className={styles.shade}/>
        </div>
        <div className={styles.topline}>
          <p className="section-index">Case study / {data.index}</p>
          <span>Creative engineering / Baseball</span>
        </div>
        <div className={`case-title ${styles.title}`}>
          <p>{data.kicker}</p>
          <h1 id="case-title">
            <span className="case-title-line case-title-base">{data.title}</span>{" "}
            <span className="case-title-line case-title-accent">{data.accent}</span>
          </h1>
        </div>
        <div className={styles.details}>
          <p className="case-thesis">{data.thesis}</p>
          <div className={styles.gameIdentity}><span>Application / React</span><span>Gameplay / Phaser</span><span>Rules / TypeScript</span></div>
        </div>
        <div className={styles.footline}>
          <span>Under the floodlights</span>
          <span>Conceptual stadium artwork</span>
        </div>
      </div>
    </CaseSection>
  );
}
