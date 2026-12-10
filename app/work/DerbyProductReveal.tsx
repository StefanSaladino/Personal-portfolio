/* eslint-disable @next/next/no-img-element */
import type {CaseStudyData} from "./CaseStudy";
import {CaseSection} from "./CaseStudyPrimitives";
import styles from "./DerbyProductReveal.module.css";

const CAPTURE="/projects/home-run-derby-dashboard.png";
// Source coordinates in the original 1900 × 951 image, inspected before this pass.
const regions=[
 {id:"player",number:"01",label:"Player selection",title:"Choose the hitter.",description:"Shohei Ohtani, #17. Left-handed, unlimited practice.",detail:"The selected batter determines the player context for the session.",box:[430,142,755,250]},
 {id:"practice",number:"02",label:"Practice configuration",title:"Make every swing count.",description:"Unlimited swings, with live timing, contact, exit velocity, launch angle and distance feedback.",detail:"End the session to save completed practice totals to the hitter’s local record.",box:[430,406,748,177]},
 {id:"stadium",number:"03",label:"Stadium selection",title:"Change the field.",description:"Oracle Park is selected, with its field dimensions and calm baseline condition displayed.",detail:"339 / 399 / 391 / 415 / 309 ft.",box:[430,603,748,141]}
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
   <header className={styles.heading}><p className="section-index">Inside the game / Practice</p><h2 id="interface-heading">Before the first pitch.</h2></header>
   <figure className={styles.original}>
    <DerbyCapture src={src} alt={data.imageAlt||"Actual Home Run Derby practice interface"} mode="wide"/>
    <figcaption><span>{data.imageCaption||"Original practice capture"}</span><a href={src} target="_blank" rel="noreferrer">Original capture (1900 × 951)</a></figcaption>
   </figure>
   <div className={styles.details}>
    {regions.map(region=><article className={styles.detail} key={region.id} data-interface-detail={region.id}>
     <p className={`section-index ${styles.detailIndex}`}>{region.number} / {region.label}</p>
     <figure><Crop src={src} box={region.box} alt={"Original interface crop: "+region.label}/></figure>
     <div className={styles.detailText}><h3>{region.title}</h3><p>{region.description}</p><p className={styles.fact}>{region.detail}</p></div>
    </article>)}
   </div>
  </div>
 </CaseSection>;
}
