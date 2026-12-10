import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
const read=p=>readFile(new URL("../"+p,import.meta.url),"utf8");
test("CRM website intelligence uses three accessible, local-only illustrative workflow states",async()=>{
 const [s,c,css]=await Promise.all(["app/work/CaseStudy.tsx","app/work/CrmIntelligenceChapter.tsx","app/work/CrmIntelligenceChapter.module.css"].map(read));
 assert.match(s,/data\.theme === "crm" && <CrmIntelligenceChapter \/>/);
 assert.match(s,/id: "website-intelligence", label: "Website intelligence"/);
 assert.match(s,/data\.theme === "crm" && <CrmAuthorityChapter \/>/);
 assert.equal([...c.matchAll(/id:"(inspect|track|resolve)"/g)].length,3);
 assert.match(c,/aria-pressed=\{selected===stage.id\}/);
 assert.match(c,/onClick=\{\(\)=>setSelected\(stage.id\)\}/);
 assert.match(c,/role="status"/);
 assert.match(c,/data-audit-target=\{stage\}/);assert.match(c,/inspection\.webp/);assert.doesNotMatch(c,/<svg/);
 assert.match(c,/data-record-stage=\{stage\}/);
 assert.match(c,/not a product screenshot or an actual website audit/);
 assert.match(c,/not verified CRM status names/);
 assert.match(css,/prefers-reduced-motion:reduce/);
 assert.match(css,/grid-template-columns:minmax\(0,1fr\)/);
 assert.doesNotMatch(c,/fetch\(|XMLHttpRequest|localStorage|requestAnimationFrame|preventDefault\(|https?:\/\/|[←→↑↓↗↘↖↙]/u);
});
test("static export includes workflow chapter only on CRM",async()=>{
 for(const slug of ["boomer-automation-crm","home-run-derby","collaborative-pwa","top-set"]){
  const html=await read("out/work/"+slug+"/index.html");
  if(slug==="boomer-automation-crm"){
   assert.match(html,/<figure[^>]*data-crm-intelligence="r04-07"/);
   assert.match(html,/href="#website-intelligence"/);
   assert.match(html,/id="website-intelligence"/);
   for(const label of ["Inspect","Track","Resolve"])assert.ok(html.includes(label));
  }else assert.doesNotMatch(html,/<figure[^>]*data-crm-intelligence="r04-07"/);
 }
});
