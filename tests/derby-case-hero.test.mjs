import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
const read=p=>readFile(new URL("../"+p,import.meta.url),"utf8");
test("Derby laboratory opens with a real photographic specimen and accessible conceptual variables",async()=>{
 const [s,h,c,p]=await Promise.all(["app/work/CaseStudy.tsx","app/work/DerbyHero.tsx","app/work/DerbyHero.module.css","app/work/DerbyProductReveal.tsx"].map(read));
 assert.match(s,/data\.theme === "hrd" \? <DerbyHero data=\{data\} \/>/);
 assert.match(s,/<CrmHeroSequence>\{hero\}<\/CrmHeroSequence>/);
 assert.match(h,/data-derby-laboratory="anatomy-01"/);
 assert.match(h,/baseball-ball_TXQJEEV01S\.jpg/);
 assert.match(h,/Kai Oberhäuser \/ CC0/);
 assert.match(h,/aria-pressed=\{selected===item.id\}/);
 assert.match(h,/role="status"/);
 assert.match(h,/No measured gameplay values/);
 for(const name of ["velocity","angle","spin","gravity"])assert.ok(h.includes('id:"'+name+'"'));
 assert.match(c,/prefers-reduced-motion:reduce/);
 assert.doesNotMatch(h+c,/DerbyOpeningFilm|mountCinema|<video|<canvas|<svg|position:sticky|requestAnimationFrame|scrollTo\(|preventDefault\(/);
 assert.match(p,/1900 × 951/);
 for(const id of ["player","practice","stadium"])assert.ok(p.includes('id:"'+id+'"'));
});
test("only Derby export has the laboratory, retaining authentic interface evidence",async()=>{
 for(const slug of ["boomer-automation-crm","home-run-derby","collaborative-pwa","top-set"]){
  const html=await read("out/work/"+slug+"/index.html");
  if(slug==="home-run-derby"){
   assert.match(html,/data-derby-laboratory="anatomy-01"/);
   assert.match(html,/id="opening-pitch"/);assert.match(html,/id="interface"/);
   assert.doesNotMatch(html,/data-derby-sequence="r04-11r2"|data-derby-opening="r04-11"/);
  }else assert.doesNotMatch(html,/data-derby-laboratory="anatomy-01"/);
 }
});
