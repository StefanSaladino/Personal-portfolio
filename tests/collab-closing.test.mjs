import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
const read=p=>readFile(new URL("../"+p,import.meta.url),"utf8");
test("R04.24 replaces only the Collaborative closing and retains genuine media and native navigation",async()=>{
 const [s,c,css]=await Promise.all(["app/work/CaseStudy.tsx","app/work/CollabClosing.tsx","app/work/CollabClosing.module.css"].map(read));
 assert.match(s,/data\.theme === "collab" \? <CollabClosing href=\{nextHref\} label=\{data.nextLabel\} \/>/);
 assert.match(s,/<CollabEngineeringChapter \/>/);
 assert.match(s,/<CrmClosing href=\{nextHref\} label=\{data.nextLabel\} \/>/);
 assert.match(c,/id="project-notes"/);
 assert.match(c,/id="notes-heading"/);
 assert.match(c,/id="next-heading"/);
 assert.match(c,/href=\{href\} data-analytics-event="case_study_open" data-analytics-label=\{label\}/);
 assert.match(c,/\/projects\/top-set-active-workout\.jpeg/);
 assert.match(c,/\/software-media\/top-set\/gym\.jpg/);
 assert.match(c,/currentTarget.hidden=true/);
 assert.equal((c.match(/loading="lazy"/g)||[]).length,2);
 assert.doesNotMatch(c,/<svg|<canvas|<video|useEffect|useState|requestAnimationFrame|scrollTo\(|preventDefault\(|https?:\/\/|[←→↑↓↗↘↖↙]/u);
 assert.match(css,/data-entrance-played="true"/);
 assert.doesNotMatch(css,/animation-timeline:/);
 assert.match(c,/useEntrance\(\)/);
 assert.match(css,/prefers-reduced-motion:reduce/);
 assert.match(css,/max-width:760px/);
 assert.doesNotMatch(css,/position:sticky/);
});
test("export preserves Collaborative anchors and isolates Top Set handoff",async()=>{
 for(const slug of ["boomer-automation-crm","home-run-derby","collaborative-pwa","top-set"]){
  const html=await read("out/work/"+slug+"/index.html");
  if(slug==="collaborative-pwa"){
   assert.match(html,/<div[^>]*data-collab-closing="r04-24"/);
   assert.match(html,/id="project-notes"/);
   assert.match(html,/href="#project-notes"/);
   assert.match(html,/href="\/work\/top-set\/"/);
   assert.match(html,/Progress is/);
  }else assert.doesNotMatch(html,/<div[^>]*data-collab-closing="r04-24"/);
 }
});
