import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
const read=p=>readFile(new URL("../"+p,import.meta.url),"utf8");
test("CRM closing reuses approved assets and preserves native navigation",async()=>{
 const [s,c,css,h,f]=await Promise.all(["app/work/CaseStudy.tsx","app/work/CrmClosing.tsx","app/work/CrmClosing.module.css","app/CrmScene.tsx","app/work/CaseStudy.module.css"].map(read));
 assert.match(s,/data\.theme === "crm" \? <CrmClosing href=\{nextHref\} label=\{data.nextLabel\} \/>/);
 assert.match(c,/href=\{href\} data-analytics-event="case_study_open" data-analytics-label=\{label\}/);
 assert.equal(c.match(/const BASEBALL="([^"]+)"/)?.[1],h.match(/const BASEBALL="([^"]+)"/)?.[1]);
 assert.match(c,/monolith-master\.webp/);assert.equal([...c.matchAll(/loading="lazy"/g)].length,2);
 assert.match(c,/Conceptual stadium lighting/);assert.match(c,/currentTarget.hidden=true/);
 assert.match(css,/animation-timeline:--crm-close/);assert.match(css,/prefers-reduced-motion:reduce/);
 assert.match(f,/\.crmNotes/);
 assert.doesNotMatch(c,/useEffect|useState|requestAnimationFrame|scrollTo\(|preventDefault\(|<video|<canvas|[←→↑↓↗↘↖↙]/u);
});
test("CRM export preserves all chapter anchors and canonical next link",async()=>{
 const html=await read("out/work/boomer-automation-crm/index.html");
 for(const id of ["overview","architecture","authorization","website-intelligence","engineering","project-notes"]){
  assert.match(html,new RegExp('id="'+id+'"'));assert.match(html,new RegExp('href="#'+id+'"'));
 }
 assert.match(html,/<div[^>]*data-crm-closing="r04-09"/);assert.match(html,/href="\/work\/home-run-derby\/"/);
 for(const slug of ["home-run-derby","collaborative-pwa","top-set"]){
  const other=await read("out/work/"+slug+"/index.html");assert.doesNotMatch(other,/<div[^>]*data-crm-closing="r04-09"/);
 }
});
