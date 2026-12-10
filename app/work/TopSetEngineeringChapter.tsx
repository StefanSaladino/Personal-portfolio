import {CaseSection} from "./CaseStudyPrimitives";
import styles from "./TopSetEngineeringChapter.module.css";

const excerpts = [
  "async setItem(key, value) {\n      const db = await database();\n      const transaction = db.transaction(WORKOUT_STORE_NAME, 'readwrite');\n      const done = transactionDone(transaction);\n      transaction.objectStore(WORKOUT_STORE_NAME).put(value, key);\n      await done;\n    }",
  "select is(\n  (select value from phase17_suffix_fingerprints where name='scoring'),\n  (\n    select coalesce(jsonb_agg(\n      jsonb_build_object(\n        'scoring_date', scoring_date,\n        'workout_id', workout_id,\n        'exercise_id', exercise_id,\n        'event_type', event_type,\n        'amount', amount,\n        'scoring_version', scoring_version,\n        'metadata', metadata\n      )\n      order by scoring_date, event_type, coalesce(exercise_id::text,''), workout_id::text\n    ), '[]'::jsonb)::text\n    from public.scoring_events\n    where user_id='46111111-1111-4111-8111-111111111111'\n      and scoring_version='lifting-v1'\n  ),\n  'suffix scoring events exactly match a full authoritative rebuild'\n);",
  "const downloaded = new Uint8Array(await data.arrayBuffer());\n  if (downloaded.byteLength !== expectedBytes.byteLength) {\n    throw new Error('Uploaded monthly PDF size verification failed.');\n  }\n\n  const downloadedHash = await sha256Hex(downloaded);\n  if (downloadedHash !== expectedHash) {\n    throw new Error('Uploaded monthly PDF integrity verification failed.');\n  }"
];

function Evidence({file,language,excerpt}:{file:string;language:string;excerpt:string}){
 return <figure className={styles.evidence}>
  <figcaption><span>{file}</span><span>{language} / Source excerpt</span></figcaption>
  <pre tabIndex={0} aria-label={file+" source excerpt"}><code>{excerpt}</code></pre>
 </figure>;
}

/** Selected engineering decisions, not a claim of independently verified production behavior. */
export default function TopSetEngineeringChapter(){
 return <CaseSection id="engineering" className={styles.chapter} labelledBy="engineering-heading">
  <div className={styles.edition}><span>Engineering narrative / Top Set</span><span>Implementation and verification</span></div>
  <div className={styles.heading}>
   <h2 id="engineering-heading">Make the difficult<br/><em>parts dependable.</em></h2>
   <p>Logging a set should take seconds. The work underneath that interaction is about ensuring that a saved intention, a corrected record and a retained report each mean what the user expects.</p>
  </div>
  <div className={styles.manuscript} data-topset-engineering="r04-31">
   <article className={styles.decision}>
    <div className={styles.copy}>
     <p className={styles.label}>Durability / IndexedDB</p>
     <h3>A write is not finished until the transaction is.</h3>
     <p>The IndexedDB adapter waits for transaction completion, rather than treating the object-store request alone as a durable write. The queue orchestration uses this persistence boundary before offering mutations to the network.</p>
     <p className={styles.annotation}>The local adapter has a fallback for restricted browser storage. The design reduces the risk of lost intentions; it does not make browser storage immune to eviction.</p>
    </div>
    <Evidence file="workoutIndexedDb.ts" language="TypeScript" excerpt={excerpts[0]}/>
   </article>
   <article className={styles.decision}>
    <div className={styles.copy}>
     <p className={styles.label}>Scoring / Historical correction</p>
     <h3>Rebuild what changed. Preserve what did not.</h3>
     <p>Changing an earlier workout may alter later personal-best baselines and progression awards. The optimized suffix reconciler starts from the earliest affected scoring date, retains the unaffected prefix and reconstructs downstream derived records.</p>
     <p className={styles.annotation}>The full rebuild remains the reference implementation. The pgTAP contract compares scoring events, observations and current personal-best state after the optimized path and the full rebuild. This is a test of intended equivalence, not a published benchmark or proof of a hosted test run.</p>
    </div>
    <Evidence file="046_phase17_scoring_scale_hardening.test.sql" language="pgTAP / SQL" excerpt={excerpts[1]}/>
   </article>
   <article className={styles.decision}>
    <div className={styles.copy}>
     <p className={styles.label}>Reports / Artifact integrity</p>
     <h3>Verify the replacement before promoting it.</h3>
     <p>Monthly report delivery generates a unique candidate in private storage, reads the uploaded bytes back and compares both length and SHA-256 hash. Only a verified candidate proceeds to the guarded promotion boundary. The previous retained file is cleaned up after promotion.</p>
     <p className={styles.annotation}>The application includes a focused test for removing a failed, unpromoted candidate. A matching hash is an integrity check, not a substitute for storage authorization or a claim of a security audit.</p>
    </div>
    <Evidence file="trainingReportPdfStorageService.ts" language="TypeScript" excerpt={excerpts[2]}/>
   </article>
  </div>
  <div className={styles.release}>
   <div className={styles.releaseIntro}><p className={styles.label}>Release contract / Source documented</p><h3>Different checks answer different questions.</h3><p>Top Set separates local correctness, browser behavior and hosted database proof. A successful build alone cannot establish all three.</p></div>
   <dl className={styles.gates}>
    <div><dt><code>npm run validate</code></dt><dd>Type checking, unit and component tests, integration tests, production build and bundle budget, repository database-contract validation.</dd></div>
    <div><dt><code>npm run test:release</code></dt><dd>Canonical local gate plus the Playwright desktop Chromium, Android-class Chromium and iPhone-class WebKit matrix.</dd></div>
    <div><dt>Hosted database validation</dt><dd>Migration-history verification, applicable hosted pgTAP tests, generated schema types and relevant security/performance advisor review.</dd></div>
   </dl>
   <p className={styles.disclosure}>These excerpts and gates describe the source-controlled application implementation and release contract. This portfolio chapter does not execute the original application tests, verify hosted migrations, or assert that all documented release gates have passed.</p>
  </div>
 </CaseSection>;
}
