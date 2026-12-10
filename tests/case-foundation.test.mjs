import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
const read=p=>readFile(new URL("../"+p,import.meta.url),"utf8");
test("R04.01 isolates foundation and preserves all four existing case studies",async()=>{
 const [s,p,c,home]=await Promise.all(["app/work/CaseStudy.tsx","app/work/CaseStudyPrimitives.tsx","app/work/CaseStudy.module.css","app/page.tsx"].map(read));
 assert.match(s,/data-case-foundation="r04-01"/);
 assert.match(s,/aria-label="Case study chapters"/);
 assert.match(s,/id="case-title"/);
 assert.match(s,/<dl className="case-meta">/);
 assert.match(s,/data-analytics-event="case_study_open"/);
 assert.match(p,/aria-labelledby=\{labelledBy\}/);
 assert.match(p,/loading="lazy" decoding="async"/);
 assert.match(p,/1900, 951/);
 assert.match(p,/1013, 2048/);
 assert.match(p,/1007, 2047/);
 for(const theme of ["hrd","collab","topset"])assert.ok(c.includes('data-case-theme="'+theme+'"'));
 assert.match(c,/prefers-reduced-motion: reduce/);
 assert.match(c,/grid-template-columns: minmax\(0,1fr\)/);
 assert.doesNotMatch(home,/CaseStudy\.module\.css|data-case-foundation/);
 assert.doesNotMatch(s+p,/requestAnimationFrame|scrollTo\(|preventDefault\(|<Arrow\b|[←→↑↓↗↘↖↙]/u);
 for(const slug of ["boomer-automation-crm","home-run-derby","collaborative-pwa","top-set"]){
  const page=await read("app/work/"+slug+"/page.tsx");
  assert.match(page,/<CaseStudy data=\{data\}/);
 }
});
