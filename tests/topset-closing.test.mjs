import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
const read=p=>readFile(new URL("../"+p,import.meta.url),"utf8");
test("R04.32 bookends only Top Set and retains native return and analytics",async()=>{
 const [s,c,css,p,home]=await Promise.all(["app/work/CaseStudy.tsx","app/work/TopSetClosing.tsx","app/work/TopSetClosing.module.css","app/work/top-set/page.tsx","app/page.tsx"].map(read));
 assert.match(s,/data\.theme === "collab" \? <CollabClosing href=\{nextHref\} label=\{data.nextLabel\} \/> : data\.theme === "topset" \? <TopSetClosing href=\{nextHref\} label=\{data.nextLabel\} \/>/);
 assert.match(s,/<TopSetEngineeringChapter \/>/);
 assert.match(s,/<CrmClosing href=\{nextHref\} label=\{data.nextLabel\} \/>/);
 assert.match(c,/id="project-notes"/);
 assert.match(c,/id="notes-heading"/);
 assert.match(c,/id="next-heading"/);
 assert.match(c,/href=\{href\} data-analytics-event="case_study_open" data-analytics-label=\{label\}/);
 assert.match(c,/href="\/#contact"/);
 assert.match(p,/nextHref: "\/#software"/);
 assert.match(home,/id="software"/);
 assert.match(home,/id="contact"/);
 assert.match(c,/\/software-media\/top-set\/gym\.jpg/);
 assert.match(c,/currentTarget.hidden=true/);
 assert.equal((c.match(/<img /g)||[]).length,1);
 assert.match(c,/loading="lazy"/);
 assert.doesNotMatch(c,/<svg|<canvas|<video|useEffect|useState|requestAnimationFrame|scrollTo\(|preventDefault\(|https?:\/\/|[←→↑↓↗↘↖↙]/u);
 assert.match(css,/data-entrance-played="true"/);
 assert.doesNotMatch(css,/animation-timeline:/);
 assert.match(c,/useEntrance\(\)/);
 assert.match(css,/prefers-reduced-motion:reduce/);
 assert.match(css,/max-width:760px/);
 assert.doesNotMatch(css,/position:sticky/);
});
test("static export isolates Top Set closing while retaining portfolio navigation",async()=>{
 for(const slug of ["boomer-automation-crm","home-run-derby","collaborative-pwa","top-set"]){
  const html=await read("out/work/"+slug+"/index.html");
  if(slug==="top-set"){assert.match(html,/<div[^>]*data-topset-closing="r04-32"/);assert.match(html,/id="project-notes"/);assert.match(html,/href="#project-notes"/);assert.match(html,/href="\/#software"[^>]*data-analytics-event="case_study_open"/);assert.match(html,/The work is yours/);}
  else assert.doesNotMatch(html,/<div[^>]*data-topset-closing="r04-32"/);
 }
});
