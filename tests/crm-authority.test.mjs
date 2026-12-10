import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
const read=p=>readFile(new URL("../"+p,import.meta.url),"utf8");
test("four public-safe role levels form an independent CRM authorization chapter",async()=>{
 const [s,c,css,data]=await Promise.all(["app/work/CaseStudy.tsx","app/work/CrmAuthorityChapter.tsx","app/work/CrmAuthorityChapter.module.css","app/work/boomer-automation-crm/page.tsx"].map(read));
 assert.match(s,/data\.theme === "crm" && <CrmAuthorityChapter \/>/);
 assert.match(s,/id: "authorization", label: "Authorization"/);
 assert.match(s,/data\.theme === "crm" \? <CrmTenancyChapter \/>/);
 assert.match(c,/id="authorization"/);assert.match(c,/authority\.webp/);assert.match(c,/data-photo-role=\{selected\}/);assert.doesNotMatch(c,/<svg/);
 for(const role of ["Platform owner","Organization owner","Administrator","Member"]) {
  assert.ok(c.includes('name: "'+role+'"'));
  assert.ok(data.toLowerCase().includes(role.toLowerCase()));
 }
 assert.equal([...c.matchAll(/id: "(platform|owner|admin|member)"/g)].length,4);
 assert.match(c,/aria-pressed=\{selected===role.id\}/);
 assert.match(c,/onClick=\{\(\)=>setSelected\(role.id\)\}/);
 assert.match(c,/role="status"/);
 assert.match(c,/does not grant access/);
 assert.match(c,/exact action-level permission matrix remains outside/);
 assert.match(css,/prefers-reduced-motion:reduce/);
 assert.match(css,/grid-template-columns:minmax\(0,1fr\)/);
 assert.doesNotMatch(c,/fetch\(|XMLHttpRequest|localStorage|requestAnimationFrame|preventDefault\(|[←→↑↓↗↘↖↙]/u);
});
test("authorization exhibit and direct anchor appear only on CRM export",async()=>{
 for(const slug of ["boomer-automation-crm","home-run-derby","collaborative-pwa","top-set"]){
  const html=await read("out/work/"+slug+"/index.html");
  if(slug==="boomer-automation-crm"){
   assert.match(html,/<div[^>]*data-crm-authority="r04-06"/);
   assert.match(html,/href="#authorization"/);
   assert.match(html,/id="authorization"/);
   for(const role of ["Platform owner","Organization owner","Administrator","Member"])assert.ok(html.includes(role));
  }else assert.doesNotMatch(html,/<div[^>]*data-crm-authority="r04-06"/);
 }
});
