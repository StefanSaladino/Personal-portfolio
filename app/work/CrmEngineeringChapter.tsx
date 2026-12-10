/* eslint-disable @next/next/no-img-element */
import type { CaseStudyData } from "./CaseStudy";
import { CaseSection } from "./CaseStudyPrimitives";
import styles from "./CrmEngineeringChapter.module.css";

const layers = [
  { number:"01", label:"Experience", tools:"React / TypeScript", description:"The interface is the working surface for clients, leads, tasks, appointments and website intelligence. React organizes the interactive experience; TypeScript supports clearer contracts and maintainable application code." },
  { number:"02", label:"Application boundary", tools:"Fastify / TypeScript", description:"The API is the application boundary between the authenticated interface and domain workflows. Request validation, organization scope and role policy belong to this design; the interface alone is not the authorization boundary." },
  { number:"03", label:"Persistent information", tools:"Prisma / PostgreSQL", description:"Prisma and PostgreSQL provide the data-access and persistence layers. Organization-scoped records are central to the separation of client information." },
] as const;

export default function CrmEngineeringChapter({data}:{data:Pick<CaseStudyData,"challengeTitle"|"challenge"|"approachTitle"|"approach"|"outcomeTitle"|"outcome"|"stack">}) {
  return (
    <CaseSection id="engineering" className={styles.chapter} labelledBy="engineering-heading">
      <div data-crm-engineering="r04-08" className={styles.document}>
        <header className={styles.heading}>
          <p className="section-index">Engineering / Design notes</p>
          <h2 id="engineering-heading">Behind the<br/>platform.</h2>
          <div className={styles.introduction}>
            <p>A shared product needs clear boundaries. The challenge is to extend client operations and website intelligence without eroding the rules that keep organizations separate.</p>
            <span>Technical case study<br/>Private commercial platform</span>
          </div>
        </header>

        <div className={styles.specification}>
          <div className={styles.specHeading}>
            <p className={styles.kicker}>01 / System responsibilities</p>
            <h3>From interface<br/>to information.</h3>
            <p>The stack is organized here by responsibility, rather than as a collection of technology logos.</p>
            <ul className={styles.stack} aria-label="Technology stack">{data.stack.map(tool=><li key={tool}>{tool}</li>)}</ul>
          </div>
          <figure className={styles.sectionDrawing}>
            <img className={styles.drawing} src="/software-media/crm/materials.webp" width={886} height={442} alt="" loading="lazy" decoding="async"/>
            <ol className={styles.layerList}>
              {layers.map(layer=><li key={layer.number}><span className={styles.number}>{layer.number}</span><div><h4>{layer.label}</h4><p className={styles.tools}>{layer.tools}</p><p>{layer.description}</p></div></li>)}
            </ol>
            <figcaption>Conceptual material study of software responsibilities, not a deployment topology or a reconstruction of private source code.</figcaption>
          </figure>
        </div>

        <div className={styles.decisions}>
          <div className={styles.decisionsHeading}><p className={styles.kicker}>02 / Architectural reasoning</p><h3>Decisions behind<br/>the build.</h3></div>
          <div className={styles.decisionList}>
            <article><p className={styles.kicker}>The challenge</p><h4>{data.challengeTitle}</h4><p>{data.challenge}</p></article>
            <article><p className={styles.kicker}>The approach</p><h4>{data.approachTitle}</h4><p>{data.approach}</p></article>
          </div>
        </div>

        <aside className={styles.review} aria-labelledby="engineering-review-heading">
          <div><p className={styles.kicker}>03 / Maintaining the boundaries</p><h3 id="engineering-review-heading">A design that can be checked.</h3><p>Three engineering practices support the authorization design described in this case study.</p></div>
          <dl>
            <div><dt>Validation</dt><dd>Make request expectations explicit and reject invalid input.</dd></div>
            <div><dt>Audit records</dt><dd>Provide a record that can be inspected when reviewing actions.</dd></div>
            <div><dt>Regression tests</dt><dd>Check that subsequent changes do not unintentionally weaken established behavior.</dd></div>
          </dl>
          <p className={styles.reviewNote}>These are the roles of the practices in the design, not a claim of complete test coverage or an independently verified security assessment.</p>
        </aside>

        <div className={styles.outcome}>
          <p className={styles.kicker}>04 / Current state</p>
          <h3>{data.outcomeTitle}</h3>
          <p>{data.outcome}</p>
          <p className={styles.disclosure}>Private repository · Public-safe technical description. Implementation details, internal records and test results are not disclosed here.</p>
        </div>
      </div>
    </CaseSection>
  );
}
