/* eslint-disable @next/next/no-img-element */
import styles from "./CaseStudy.module.css";

const PHOTO="/software-media/crm/monolith-master.webp";
const TOP="112,175 273,126 717,172 581,235";
const LAYERS=[
  {
    "side": "112,175 581,235 717,172 717,196 581,257 112,201",
    "shift": 0
  },
  {
    "side": "112,201 581,260 717,200 717,224 581,288 112,225",
    "shift": 27
  },
  {
    "side": "112,229 581,293 717,229 717,252 581,317 112,253",
    "shift": 55
  },
  {
    "side": "112,257 581,323 717,257 717,280 581,347 112,279",
    "shift": 83
  },
  {
    "side": "112,285 581,352 717,286 717,310 581,378 112,305",
    "shift": 111
  }
];

/** The same approved photo supplies the assembled object and every separated layer. */
export default function CrmHeroArtwork() {
  return (
    <figure className={styles.crmArtwork} data-crm-case-art="r04-03">
      <div className={styles.crmArtworkSurface} data-crm-case-surface>
        <div className={styles.crmCamera}>
        <img
          src={PHOTO}
          data-crm-case-photo
          width={1672}
          height={940}
          alt="Conceptual architectural sculpture of five dark glass layers, illuminated by amber light."
          fetchPriority="high"
          loading="eager"
          decoding="async"
        />
        <svg className={styles.crmExploded} viewBox="0 0 836 470" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <defs>
            <clipPath id="case-crm-top"><polygon points={TOP}/></clipPath>
            {LAYERS.map((layer,i)=><clipPath key={i} id={"case-crm-edge-"+i}><polygon points={layer.side}/></clipPath>)}
          </defs>
          {[4,3,2,1,0].map(i=>(
            <g key={i} data-crm-case-layer={i}>
              <g transform={"translate(0 "+LAYERS[i].shift+")"} clipPath="url(#case-crm-top)"><image href={PHOTO} width="836" height="470" preserveAspectRatio="none"/></g>
              <g clipPath={"url(#case-crm-edge-"+i+")"}><image href={PHOTO} width="836" height="470" preserveAspectRatio="none"/></g>
            </g>
          ))}
        </svg>
        </div>
      </div>
      <figcaption className={styles.crmArtworkCaption}>
        <span>Architectural study / 01</span>
        <span>Conceptual visualization · Private platform</span>
      </figcaption>
    </figure>
  );
}
