import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
const read=p=>readFile(new URL("../"+p,import.meta.url),"utf8");
test("CRM-only multi-tenant architecture remains conceptual and accessible",async()=>{
 const [s,c,css]=await Promise.all(["app/work/CaseStudy.tsx","app/work/CrmTenancyChapter.tsx","app/work/CrmTenancyChapter.module.css"].map(read));
 assert.match(s,/data\.theme === "crm" \? <CrmTenancyChapter \/>/);
 assert.match(s,/data\.nodes\.map/);
 assert.match(c,/id="architecture"/);
 assert.match(c,/id="architecture-heading"/);
 assert.match(c,/tenancy\.webp/);assert.match(c,/data-scope-photo=\{selected\}/);
 assert.match(css,/data-scope-photo="a"/);assert.match(css,/data-scope-photo="b"/);assert.doesNotMatch(c,/<svg/);
 assert.match(c,/aria-pressed=\{selected===org.id\}/);
 assert.match(c,/onClick=\{\(\)=>setSelected\(org.id\)\}/);
 assert.match(c,/role="status"/);
 assert.match(c,/fictional organizations/);assert.match(c,/not a live authorization test/);
 assert.match(css,/prefers-reduced-motion: reduce/);
 assert.match(css,/animation-timeline:view\(\)/);
 assert.match(css,/grid-template-columns:minmax\(0,1fr\)/);
 assert.doesNotMatch(c,/fetch\(|XMLHttpRequest|localStorage|supabase|requestAnimationFrame|scrollTo\(|preventDefault\(|[←→↑↓↗↘↖↙]/u);
});
test("static export includes conceptual exhibit only on CRM",async()=>{
 for(const slug of ["boomer-automation-crm","home-run-derby","collaborative-pwa","top-set"]){
  const html=await read("out/work/"+slug+"/index.html");
  if(slug==="boomer-automation-crm"){
   assert.match(html,/<figure[^>]*data-crm-tenancy="r04-05"/);
   assert.match(html,/id="architecture"/);
   assert.match(html,/Organization A/);assert.match(html,/Organization B/);
   assert.match(html,/not a live authorization test/);
  }else assert.doesNotMatch(html,/<figure[^>]*data-crm-tenancy="r04-05"/);
 }
});
