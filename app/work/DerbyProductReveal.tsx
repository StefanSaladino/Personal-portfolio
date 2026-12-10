/* eslint-disable @next/next/no-img-element */
import type {CaseStudyData} from "./CaseStudy";
import {CaseSection} from "./CaseStudyPrimitives";
import styles from "./DerbyProductReveal.module.css";

const CAPTURE="/projects/home-run-derby-dashboard.png";
// Source coordinates in the original 1900 × 951 image, inspected before this pass.
const regions=[
 {id:"player",number:"01",label:"Player selection",title:"Choose the hitter.",description:"The captured practice screen identifies the selected batter, handedness and practice mode.",detail:"Selected batter: Shohei Ohtani · #17 · Left · Unlimited.",box:[430,142,755,250]},
 {id:"practice",number:"02",label:"Practice configuration",title:"Make every swing count.",description:"Unlimited swings, with live timing, contact, exit velocity, launch angle and distance feedback. Ending the session saves completed practice totals to the hitter's local record.",detail:"No clock, out limit or attempt limit in this captured practice mode.",box:[430,406,748,177]},
 {id:"stadium",number:"03",label:"Stadium selection",title:"Change the field.",description:"Oracle Park is selected in the original capture. The interface surfaces its field dimensions and the calm baseline condition.",detail:"Oracle Park · 339 / 399 / 391 / 415 / 309 ft · Calm baseline.",box:[430,603,748,141]}
] as const;
function Crop({src=CAPTURE,box,alt}:{src?:string;box:readonly [number,number,number,number];alt:string}){
 const [x,y,w,h]=box;
 return <div className={styles.crop} style={{aspectRatio:w+"/"+h}}>
  <img src={src} alt={alt} width={1900} height={951} loading="lazy" decoding="async" style={{width:(1900/w*100)+"%",left:(-x/w*100)+"%",top:(-y/h*100)+"%"}}/>
 </div>;
}
export function DerbyCapture({src=CAPTURE,alt,mode}:{src?:string;alt:string;mode:"wide"|"mobile"}){
 return mode==="wide"?<div className={styles.wide}><img src={src} width={1900} height={951} alt={alt} loading="lazy" decoding="async"/></div>:<div className={styles.mobile}><Crop src={src} alt={alt} box={[405,123,812,808]}/></div>;
}
export default function DerbyProductReveal({data}:{data:Pick<CaseStudyData,"imageSrc"|"imageAlt"|"imageCaption">}){
 const src=data.imageSrc||CAPTURE;
 return <CaseSection id="interface" className={styles.chapter} labelledBy="interface-heading">
  <div data-derby-product="r04-12">
   <header className={styles.heading}><p className="section-index">03 / Inside the game</p><h2 id="interface-heading">The practice<br/>experience.</h2><p>Actual product capture, from the selected player and rules to the stadium in which the game takes place.</p></header>
   <figure className={styles.original}>
    <DerbyCapture src={src} alt={data.imageAlt||"Actual Home Run Derby practice interface"} mode="wide"/>
    <figcaption><span>{data.imageCaption||"Original practice capture"}</span><a href={src} target="_blank" rel="noreferrer">View original capture (1900 × 951)</a></figcaption>
   </figure>
   <div className={styles.details}>
    {regions.map(region=><article className={styles.detail} key={region.id} data-interface-detail={region.id}>
     <div className={styles.detailText}><p className="section-index">{region.number} / {region.label}</p><h3>{region.title}</h3><p>{region.description}</p><p className={styles.fact}>{region.detail}</p></div>
     <figure><Crop src={src} box={region.box} alt={"Original interface crop: "+region.label}/><figcaption>Original capture / {region.label}</figcaption></figure>
    </article>)}
   </div>
  </div>
 </CaseSection>;
}
