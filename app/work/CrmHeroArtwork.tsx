/* eslint-disable @next/next/no-img-element */
import styles from "./CaseStudy.module.css";

/** R04.03: static photographic composition. R04.04 owns its motion. */
export default function CrmHeroArtwork() {
  return (
    <figure className={styles.crmArtwork} data-crm-case-art="r04-03">
      <div className={styles.crmArtworkSurface}>
        <img
          src="/software-media/crm/monolith-master.webp"
          width={1672}
          height={940}
          alt="Conceptual architectural sculpture of five dark glass layers, illuminated by amber light."
          fetchPriority="high"
          loading="eager"
          decoding="async"
        />
      </div>
      <figcaption className={styles.crmArtworkCaption}>
        <span>Architectural study / 01</span>
        <span>Conceptual visualization · Private platform</span>
      </figcaption>
    </figure>
  );
}
