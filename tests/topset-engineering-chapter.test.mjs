import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
const read=p=>readFile(new URL("../"+p,import.meta.url),"utf8");
test("Top Set engineering is scoped, source grounded and explicit about release verification",async()=>{
 const [s,c,css]=await Promise.all(["app/work/CaseStudy.tsx","app/work/TopSetEngineeringChapter.tsx","app/work/TopSetEngineeringChapter.module.css"].map(read));
 assert.match(s,/data\.theme === "collab" \? <CollabEngineeringChapter \/> : data\.theme === "topset" \? <TopSetEngineeringChapter \/>/);
 assert.match(s,/<TopSetArchitectureChapter \/>/);
 assert.match(s,/<CaseNarrative label="The challenge"/);
 assert.match(c,/id="engineering"/);
 assert.match(c,/id="engineering-heading"/);
 assert.equal((c.match(/<Evidence file=/g)||[]).length,3);
 for(const token of ["await done;","suffix scoring events exactly match a full authoritative rebuild","downloadedHash !== expectedHash","npm run validate","npm run test:release","does not execute the original application tests"])assert.ok(c.includes(token),token);
 assert.match(c,/tabIndex=\{0\}/);
 assert.match(css,/overflow-wrap:anywhere/);
 assert.match(css,/max-width:850px/);
 assert.doesNotMatch(c,/<img|<svg|<canvas|<video|useState|useEffect|fetch\(|requestAnimationFrame|scrollTo\(|preventDefault\(|[←→↑↓↗↘↖↙]/u);
});
test("static export preserves engineering anchors and isolates Top Set narrative",async()=>{
 for(const slug of ["boomer-automation-crm","home-run-derby","collaborative-pwa","top-set"]){
  const html=await read("out/work/"+slug+"/index.html");
  if(slug==="top-set"){assert.match(html,/<div[^>]*data-topset-engineering="r04-31"/);assert.match(html,/id="engineering"/);assert.match(html,/href="#engineering"/);}
  else assert.doesNotMatch(html,/<div[^>]*data-topset-engineering="r04-31"/);
 }
});
