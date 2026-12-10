import { CaseSection } from "./CaseStudyPrimitives";
import styles from "./CollabEngineeringChapter.module.css";

const workerExcerpt = `if (request.method !== 'GET') return;

const url = new URL(request.url);

// Never cache Supabase or any other cross-origin request.
if (url.origin !== self.location.origin) return;`;

const recipeExcerpt = `grant select, insert, delete on public.recipes to authenticated;
grant update (name, date_tried, updated_by)
  on public.recipes
  to authenticated;`;

const hostingExcerpt = `[[headers]]
  for = "/service-worker.js"
  [headers.values]
    Cache-Control = "public, max-age=0, must-revalidate"
    Service-Worker-Allowed = "/"`;

function SourceExcerpt({ file, language, children }: { file: string; language: string; children: string }) {
  return <figure className={styles.source}>
    <figcaption><span>{file}</span><span>{language} / Source excerpt</span></figcaption>
    <pre tabIndex={0} aria-label={file+" source excerpt"}><code>{children}</code></pre>
  </figure>;
}

/** Editorial account of implemented decisions, not a live app or an audit. */
export default function CollabEngineeringChapter() {
  return <CaseSection id="engineering" className={styles.chapter} labelledBy="engineering-heading">
    <div className={styles.edition}><span>Engineering notes / Collaborative PWA</span><span>Implementation decisions</span></div>
    <div className={styles.heading}>
      <h2 id="engineering-heading">Small by design.<br/><em>Not by compromise.</em></h2>
      <p>A private app for two people doesn't need the infrastructure of a public platform. It does need considered decisions about deployment, offline behavior and the way new features inherit permissions.</p>
    </div>

    <div className={styles.manuscript} data-collab-engineering="r04-23">
      <div className={styles.margin}>
        <p className={styles.label}>Design constraint</p>
        <p className={styles.target}>$0<span>operating-cost target</span></p>
        <p className={styles.marginNote}>A documented project target, not a verified hosting invoice or a promise of future pricing.</p>
        <dl className={styles.stack}>
          <div><dt>Browser</dt><dd>React · Vite · TypeScript</dd></div>
          <div><dt>Data &amp; identity</dt><dd>Supabase · PostgreSQL</dd></div>
          <div><dt>Delivery</dt><dd>Netlify · Installable PWA</dd></div>
        </dl>
      </div>

      <div className={styles.decisions}>
        <article className={styles.decision}>
          <p className={styles.label}>Deployment and updates</p>
          <h3>Ship a web app.<br/>Make it feel at home.</h3>
          <p>The free-tier architecture uses a Vite-built browser application, Supabase for identity and data, and Netlify for static hosting. A standalone web manifest and production-only service worker make the app installable without introducing a separate native release.</p>
          <p>Fingerprinted assets can remain cached, while the service-worker script must be revalidated so a new release can replace the old shell. The development build deliberately skips worker registration to avoid stale caches during iteration.</p>
          <SourceExcerpt file="netlify.toml" language="TOML">{hostingExcerpt}</SourceExcerpt>
          <p className={styles.annotation}>The worker itself has a different cache policy from versioned static assets. Installation and updates have a lifecycle of their own.</p>
        </article>

        <article className={styles.decision}>
          <p className={styles.label}>Offline boundaries</p>
          <h3>Keep the shell.<br/>Leave private data on the network.</h3>
          <p>The service worker caches the same-origin application shell and static responses. It excludes non-GET requests and all cross-origin requests, including the app's Supabase requests. The navigation fallback can load the cached shell when the network is unavailable.</p>
          <SourceExcerpt file="public/service-worker.js" language="JavaScript">{workerExcerpt}</SourceExcerpt>
          <p className={styles.annotation}>An offline shell is not offline synchronization. This design does not promise that private records or edits remain available without a connection, nor does it establish that the browser stores no session data elsewhere.</p>
        </article>

        <article className={styles.decision}>
          <p className={styles.label}>Schema evolution</p>
          <h3>Extend the product.<br/>Keep the rules intact.</h3>
          <p>When shared recipes were added, the migration reused the couple-membership check, added row-level security and restricted the columns that authenticated clients could update. It also conditionally enrolled recipes in the existing Realtime publication.</p>
          <SourceExcerpt file="0012 migration / Shared recipes" language="SQL">{recipeExcerpt}</SourceExcerpt>
          <p className={styles.annotation}>The column grant complements the row policies: clients may edit a recipe's name, tried date and updater, while the original creator and workspace identifiers are not included in that update grant.</p>
          <p>The same migration permits the creator of an active private wheel item to edit its title and description without granting their partner additional visibility. New product requirements can be accommodated without replacing the existing ownership model.</p>
        </article>
      </div>
    </div>

    <div className={styles.conclusion}>
      <p className={styles.label}>What the design makes possible</p>
      <div><h3>More ways to share.<br/>The same private space.</h3><p>Features grow around the existing workspace and authorization model. The result is a small product with a deliberate separation between delivery, shared state and private authority.</p></div>
    </div>
    <p className={styles.disclosure}>Selected excerpts from the original project source, reproduced for this case study. They describe implemented design decisions, not a live security assessment, production cost measurement or proof of complete test coverage.</p>
  </CaseSection>;
}
