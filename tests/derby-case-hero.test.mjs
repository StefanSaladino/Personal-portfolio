import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
const read=p=>readFile(new URL("../"+p,import.meta.url),"utf8");
test("Derby hero uses attributed real photography and preserves previous case studies",async()=>{
 const [s,c,css,home]=await Promise.all(["app/work/CaseStudy.tsx","app/work/DerbyHero.tsx","app/work/DerbyHero.module.css","app/CrmScene.tsx"].map(read));
 assert.match(s,/data\.theme === "hrd" \? <DerbyHero data=\{data\} \/>/);
 assert.match(s,/<CrmHeroSequence>\{hero\}<\/CrmHeroSequence>/);
 assert.match(c,/VyStar_Ballpark_night\.jpg/);
 assert.match(c,/Ballpark photo: Keiteay · CC0/);
 assert.equal(c.match(/const BASEBALL="([^"]+)"/)?.[1],home.match(/const BASEBALL="([^"]+)"/)?.[1]);
 assert.match(c,/width=\{3080\} height=\{2310\}/);
 assert.match(c,/fetchPriority="high"/);
 assert.equal([...c.matchAll(/currentTarget.hidden=true/g)].length,2);
 for(const field of ["index","kicker","title","accent","thesis"])assert.ok(c.includes("data."+field));
 assert.match(c,/id="case-title"/);
 assert.match(css,/grid-template-rows:auto auto minmax\(190px,53vw\) auto auto/);
 assert.doesNotMatch(c+css,/requestAnimationFrame|useEffect|<video|<canvas|animation-timeline|@keyframes|scrollTo\(|preventDefault\(|[←→↑↓↗↘↖↙]/u);
});
test("only Derby static export receives the new stadium hero",async()=>{
 for(const slug of ["boomer-automation-crm","home-run-derby","collaborative-pwa","top-set"]){
  const html=await read("out/work/"+slug+"/index.html");
  if(slug==="home-run-derby"){
   assert.match(html,/<div[^>]*data-derby-case-hero="r04-10"/);
   assert.match(html,/id="case-title"/);assert.match(html,/Ballpark photo: Keiteay/);
   assert.match(html,/id="interface"/);
  }else assert.doesNotMatch(html,/<div[^>]*data-derby-case-hero="r04-10"/);
 }
});
