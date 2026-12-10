"use client";
/* eslint-disable @next/next/no-img-element */
import {useState,type CSSProperties} from "react";
import {CaseSection} from "./CaseStudyPrimitives";
import styles from "./CollabProductChapter.module.css";

const WIDTH=1013,HEIGHT=2048;
// Pixel bounds measured against the existing privacy-redacted home capture.
// These are inspection hotspots, not buttons connected to the real application.
const entries=[
 {name:"Add a date idea",top:519,bottom:698,heading:"Something to look forward to.",detail:"An idea can be saved for later, giving both people a place to return to the plans they want to make."},
 {name:"Save a place",top:729,bottom:908,heading:"A place worth remembering.",detail:"Food, coffee, drinks, dessert or something fun: the shared home gives saved places a dedicated entry point."},
 {name:"Save a recipe",top:933,bottom:1113,heading:"Something to try together.",detail:"Keep recipes to try and remember when they were made. The product brings these everyday decisions into the same shared space."},
 {name:"Make a bet",top:1147,bottom:1326,heading:"A little friendly competition.",detail:"Set predictions and build wheels. The wager flow is a different kind of shared activity, with ownership and settlement rules addressed later in the case study."},
 {name:"Leave a note",top:1357,bottom:1535,heading:"A moment of connection.",detail:"Send a note or a surprise popup. The next part of the case study looks at how shared updates and recipient-specific actions are handled."},
] as const;
const percent=(value:number,total:number)=>(value/total*100).toFixed(5)+"%";

export default function CollabProductChapter({src}:{src:string}){
 const [active,setActive]=useState(0);
 const entry=entries[active],cropTop=entry.top-20,cropHeight=entry.bottom-entry.top+40;
 return <CaseSection id="interface" className={styles.chapter} labelledBy="interface-heading">
  <div className={styles.edition}><span>02 / Exploring the shared space</span><span>Product interface / Original capture</span></div>
  <header className={styles.heading}>
   <h2 id="interface-heading">Everyday things.<br/><em>One place for them.</em></h2>
   <p>Rather than a collection of separate tools, the shared home brings five starting points into one mobile experience. Select any highlighted area to look more closely.</p>
  </header>
  <div className={styles.exhibit}>
   <figure className={styles.context}>
    <div className={styles.capture} data-collab-product-capture="original">
     <img src={src} width={WIDTH} height={HEIGHT} alt="Original shared-home interface with date ideas, places, recipes, bets and notes; private names redacted." loading="lazy" decoding="async"/>
     <div className={styles.hotspots} role="group" aria-label="Inspect shared-home features">
      {entries.map((item,i)=><button type="button" key={item.name} aria-label={"Inspect "+item.name} aria-pressed={active===i} aria-controls="collab-feature-detail" className={styles.hotspot} style={{top:percent(item.top,HEIGHT),height:percent(item.bottom-item.top,HEIGHT)} as CSSProperties} onClick={()=>setActive(i)}><span className={styles.srOnly}>{item.name}</span></button>)}
     </div>
    </div>
    <figcaption>Actual shared-home screen. Select an action to inspect it.</figcaption>
   </figure>
   <div className={styles.inspection} id="collab-feature-detail">
    <div className={styles.detailHeader}><p className={styles.label}>Selected feature</p><span>{String(active+1).padStart(2,"0")} / 05</span></div>
    <div className={styles.detailText} aria-live="polite" aria-atomic="true" key={entry.name}>
     <p className={styles.featureName}>{entry.name}</p>
     <h3>{entry.heading}</h3>
     <p>{entry.detail}</p>
    </div>
    <figure className={styles.detailFigure}>
     <div className={styles.crop} style={{aspectRatio:WIDTH+"/"+cropHeight} as CSSProperties}>
      <img src={src} width={WIDTH} height={HEIGHT} alt={"Enlarged original interface: "+entry.name} loading="lazy" decoding="async" style={{top:percent(-cropTop,cropHeight)}}/>
     </div>
     <figcaption>Detail from the original capture, not a recreated app screen.</figcaption>
    </figure>
    <div className={styles.selector} role="group" aria-label="Choose a feature to inspect">
     {entries.map((item,i)=><button type="button" key={item.name} aria-pressed={active===i} aria-controls="collab-feature-detail" onClick={()=>setActive(i)}>{item.name}</button>)}
    </div>
   </div>
  </div>
  <div className={styles.coda}><p>This is an interactive portfolio exhibit, not a connected account. No live actions or personal data are submitted.</p><a href={src} target="_blank" rel="noreferrer">View original redacted capture</a></div>
 </CaseSection>;
}
