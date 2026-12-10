import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
const read=p=>readFile(new URL("../"+p,import.meta.url),"utf8");
test("CRM engineering chapter preserves the public narrative and separates confirmed stack from conceptual explanation",async()=>{
 const [s,c,css,d]=await Promise.all(["app/work/CaseStudy.tsx","app/work/CrmEngineeringChapter.tsx","app/work/CrmEngineeringChapter.module.css","app/work/boomer-automation-crm/page.tsx"].map(read));
 assert.match(s,/data\.theme === "crm" \? <CrmEngineeringChapter data=\{data\} \/>/);
 assert.match(s,/<CaseNarrative label="The challenge"/);
 assert.match(s,/data\.theme === "crm" && <CrmIntelligenceChapter \/>/);
 assert.match(c,/id="engineering"/);
 assert.match(c,/id="engineering-heading"/);
 for(const tool of ["React","TypeScript","Fastify","Prisma","PostgreSQL"]){assert.ok(c.includes(tool));assert.ok(d.includes(tool));}
 for(const field of ["challengeTitle","challenge","approachTitle","approach","outcomeTitle","outcome","stack"])assert.ok(c.includes("data."+field));
 assert.match(c,/not a deployment topology/);assert.match(c,/materials\.webp/);assert.doesNotMatch(c,/<svg/);
 assert.match(c,/not a claim of complete test coverage/);
 assert.match(c,/test results are not disclosed/);
 assert.match(css,/grid-template-columns:minmax\(0,1fr\)/);
 assert.doesNotMatch(c,/useState|useEffect|fetch\(|requestAnimationFrame|<video|<canvas|<button|[←→↑↓↗↘↖↙]/u);
});
test("static export includes CRM technical chapter only on its own route",async()=>{
 for(const slug of ["boomer-automation-crm","home-run-derby","collaborative-pwa","top-set"]){
  const html=await read("out/work/"+slug+"/index.html");
  if(slug==="boomer-automation-crm"){
   assert.match(html,/<div[^>]*data-crm-engineering="r04-08"/);
   assert.match(html,/id="engineering"/);
   assert.match(html,/id="engineering-heading"/);
   assert.match(html,/A solid base I can keep extending/);
   assert.match(html,/Regression tests/);
  }else assert.doesNotMatch(html,/<div[^>]*data-crm-engineering="r04-08"/);
 }
});
