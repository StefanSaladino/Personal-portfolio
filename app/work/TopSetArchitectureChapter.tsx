import {CaseSection} from "./CaseStudyPrimitives";
import styles from "./TopSetArchitectureChapter.module.css";

const outputs=[
 {id:"progress",title:"Personal performance",version:"lifting-v1 / Personal records",evidence:"Completed comparable working-set observations",boundary:"exercise_progress_observations · exercise_progress",read:"get_my_exercise_progress_history",result:"Personal bests, exercise history and comparable trends.",limit:"Self-scoped reads; current best is distinct from the latest observation."},
 {id:"competition",title:"Competition",version:"lifting-v1 / Scoring",evidence:"Persisted qualifying workouts and canonical exercise evidence",boundary:"scoring_events",read:"Guarded standings and activity read models",result:"Daily XP, group standings and bounded activity summaries.",limit:"Server-derived awards; group membership is enforced, and the activity feed does not expose raw sets."},
 {id:"volume",title:"Training intelligence",version:"muscle-volume-v1 / Non-XP",evidence:"Completed sets, ordered stages and pre-workout personal baselines",boundary:"Versioned set-quality and exercise-to-muscle contribution rules",read:"Rolling 7/28-day read models · Completed report source",result:"Effective sets, confidence context and report interpretation.",limit:"A performance proxy, not factual RIR; never an additional XP source."}
] as const;

/** Source-grounded conceptual cross-section; not a live deployment diagram. */
export default function TopSetArchitectureChapter(){
 return <CaseSection id="architecture" className={styles.chapter} labelledBy="architecture-heading">
  <div className={styles.edition}><span>System architecture / Top Set</span><span>Source model · Authority · Read models</span></div>
  <div className={styles.heading}>
   <h2 id="architecture-heading">One workout.<br/><em>Different meanings.</em></h2>
   <p>The same training evidence supports several features without becoming several competing sources of truth. The application separates capture, persistence, scoring and interpretation, keeping the authoritative decisions behind guarded data boundaries.</p>
  </div>
  <figure className={styles.sectionDrawing} data-topset-architecture="r04-30" aria-labelledby="section-drawing-title">
   <figcaption className={styles.drawingTitle} id="section-drawing-title"><span>Architectural section / Logical data flow</span><span>Conceptual, source-backed · Not deployment topology</span></figcaption>
   <div className={styles.clientLayer}>
    <div className={styles.layerLabel}>Application layer <span>React · TypeScript · Vite</span></div>
    <div className={styles.clientFlow}>
     <div><h3>Screen and feature</h3><code>src/features/workout</code><p>Task-first logging and session controls.</p></div>
     <div><h3>Hooks and services</h3><code>src/features/workout/mutations</code><p>Workout operations cross a focused service boundary.</p></div>
     <div><h3>Local durability</h3><code>workoutIndexedDb.ts</code><p>Recoverable snapshot and ordered mutation journal, not a second authoritative store.</p></div>
    </div>
   </div>
   <div className={styles.gateway}>
    <div className={styles.gatewayLabel}><span>Authority boundary</span><strong>Supabase Auth + PostgreSQL</strong></div>
    <div><code>apply_lifting_workout_mutation</code><p>Authenticated, guarded mutation gateway. Request identity and revision checks belong here.</p></div>
    <div><strong>RLS + scoped RPCs</strong><p>Ownership and role checks are server-side; navigation visibility is not authorization.</p></div>
   </div>
   <div className={styles.sourceLayer}>
    <div className={styles.layerLabel}>Canonical workout evidence <span>Persisted source records</span></div>
    <div className={styles.sourceFlow}>
     <div><code>workout_sessions</code><p>Session identity, lifecycle, timing and scoring date.</p></div>
     <div><code>workout_exercises</code><p>Ordered exercises referencing canonical <code>exercise_catalog</code> identity.</p></div>
     <div><code>workout_sets</code><p>Independent logical sets, load, reps and completion.</p></div>
     <div><code>workout_set_segments</code><p>Ordered child stages for advanced sets; not extra logical set numbers.</p></div>
    </div>
    <p className={styles.sourceNote}>Supersets are structure on workout exercises. Drop sets and pyramids preserve one logical parent with ordered stages. No parallel workout model is required.</p>
   </div>
   <div className={styles.fanLabel}><span>Completed workout evidence</span><span>Separate derivation and read boundaries</span></div>
   <div className={styles.outputs}>
    {outputs.map(o=><article className={styles.output} key={o.id} data-output={o.id}>
     <p className={styles.pathLabel}>{o.version}</p>
     <h3>{o.title}</h3>
     <dl>
      <div><dt>Evidence</dt><dd>{o.evidence}</dd></div>
      <div><dt>Derived boundary</dt><dd>{o.boundary}</dd></div>
      <div><dt>Read surface</dt><dd>{o.read}</dd></div>
     </dl>
     <div className={styles.result}><strong>{o.result}</strong><p>{o.limit}</p></div>
    </article>)}
   </div>
   <p className={styles.figureNote}>A logical cross-section of selected application boundaries. Paths share completed workout evidence; they are not a claim that each is a separate service or that this drawing represents every table, dependency or trigger.</p>
  </figure>
  <div className={styles.followThrough}>
   <p className={styles.label}>A practical consequence</p>
   <div><h3>Change the interpretation, not the workout.</h3><p>A pyramid can remain one logical set in the workout and scoring history while its individual stages contribute differently to muscle-volume analytics. The analytics methodology can evolve without rewriting the meaning of the source record or silently awarding extra XP.</p></div>
  </div>
  <div className={styles.followThrough}>
   <p className={styles.label}>A newer product capability</p>
   <div><h3>Reports have a source of their own.</h3><p>For completed months, <code>freeze_my_monthly_training_report_source</code> freezes and fingerprints the report evidence. The report model adds interpretation in TypeScript, and the monthly PDF uses that same model. A new private PDF candidate is verified before replacing the previously retained artifact.</p><p className={styles.qualification}>The report and analytics paths are documented implementation boundaries, not independently verified production outcomes or exercise prescriptions.</p></div>
  </div>
 </CaseSection>;
}
