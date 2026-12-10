/* eslint-disable @next/next/no-img-element */
import type { CaseStudyData } from "./CaseStudy";
import { CaseSection } from "./CaseStudyPrimitives";
import deviceStyles from "../CrmScene.module.css";
import styles from "./CollabHero.module.css";

const CAPTURE="/projects/collaborative-pwa-private-blurred.png";

/** R04.17 — existing approved device frame, not new hardware artwork. */
export default function CollabHero({data}:{data:Pick<CaseStudyData,"index"|"title"|"accent"|"imageSrc">}){
 const src=data.imageSrc||CAPTURE;
 return <CaseSection className={`case-hero ${styles.hero}`} labelledBy="case-title">
  <div className={styles.composition} data-collab-case-hero="r04-17">
   <header className={styles.edition}><span>Case study / {data.index}</span><span>Real-time product / Mobile-first PWA</span></header>
   <div className={styles.layout}>
    <div className={styles.copy}>
     <div className={`case-title ${styles.title}`}>
      <h1 id="case-title"><span className="case-title-line case-title-base">{data.title}</span>{" "}<span className="case-title-line case-title-accent">{data.accent}</span></h1>
     </div>
     <p className={styles.statement}>The space<br/>between us.</p>
     <p className={styles.description}>A place for two people to keep the things they plan, share and remember together — while keeping the things that belong to each person private.</p>
    </div>
    <figure className={styles.product}>
     <div className={styles.productStage}>
      <div className={deviceStyles.deviceSpace+" "+styles.deviceSpace} aria-hidden="true">
       {(["warm","cool"] as const).map(side=>(
        <div className={deviceStyles.devicePosition+" "+(side==="warm"?deviceStyles.deviceWarm:deviceStyles.deviceCool)+" "+styles.devicePosition} key={side} data-device={side}>
         <div className={deviceStyles.deviceBody}>
          <div className={deviceStyles.deviceBack}/>
          <div className={deviceStyles.deviceRail}/>
          <div className={deviceStyles.deviceScreen}>
           <img src={src} width={1013} height={2048} alt="" decoding="async" loading="eager" fetchPriority={side==="warm"?"high":"auto"}/>
          </div>
          <div className={deviceStyles.deviceGlass}/>
          <div className={deviceStyles.deviceButton}/>
         </div>
        </div>
       ))}
      </div>
     </div>
     <figcaption className={styles.caption}><span>Original shared-home capture on both devices</span><span>Private names redacted</span></figcaption>
    </figure>
   </div>
   <div className={styles.endnote}><span>Designed for two. Built around ownership and trust.</span><a href="#overview">Explore the project</a></div>
  </div>
 </CaseSection>;
}
