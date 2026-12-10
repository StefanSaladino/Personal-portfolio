import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
const read=p=>readFile(new URL("../"+p,import.meta.url),"utf8");

test("R04.23 uses a dedicated source-based engineering narrative for Collaborative only",async()=>{
 const [s,c,css]=await Promise.all(["app/work/CaseStudy.tsx","app/work/CollabEngineeringChapter.tsx","app/work/CollabEngineeringChapter.module.css"].map(read));
 assert.match(s,/data\.theme === "crm" \? <CrmEngineeringChapter data=\{data\} \/> : data\.theme === "collab" \? <CollabEngineeringChapter \/>/);
 assert.match(s,/<CollabArchitectureChapter \/>/);
 assert.match(s,/<CollabPrivacyChapter src=\{data.imageSrc\} \/>/);
 assert.match(s,/<CaseNarrative label="The challenge"/);
 assert.match(c,/id="engineering"/);
 assert.match(c,/id="engineering-heading"/);
 assert.match(c,/\$0<span>operating-cost target/);
 for(const evidence of ["Cache-Control =","request.method !== 'GET'","url.origin !== self.location.origin","grant update (name, date_tried, updated_by)","row-level security","not offline synchronization"])assert.ok(c.includes(evidence),evidence);
 assert.equal((c.match(/<SourceExcerpt file=/g)||[]).length,3);
 assert.doesNotMatch(c,/<img|<canvas|<svg|<video|useEffect|useState|requestAnimationFrame|<button|[←→↑↓↗↘↖↙]/u);
 assert.match(css,/position:sticky/);
 assert.match(css,/max-width:800px/);
 assert.match(css,/prefers-reduced-motion:reduce/);
 assert.match(css,/overflow-wrap:anywhere/);
});
test("static export includes engineering manuscript only in Collaborative",async()=>{
 for(const slug of ["boomer-automation-crm","home-run-derby","collaborative-pwa","top-set"]){
  const html=await read("out/work/"+slug+"/index.html");
  if(slug==="collaborative-pwa"){
   assert.match(html,/<div[^>]*data-collab-engineering="r04-23"/);
   assert.match(html,/id="engineering-heading"/);
   assert.match(html,/Small by design/);
  }else assert.doesNotMatch(html,/<div[^>]*data-collab-engineering="r04-23"/);
 }
});
