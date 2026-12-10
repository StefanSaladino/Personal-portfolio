import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {derbyExperienceFrame,derbyDepthFrame} from "../app/work/derby-experience-motion.mjs";
const read=p=>readFile(new URL("../"+p,import.meta.url),"utf8");
test("reversible cinematic camera remains finite and bounded",()=>{
 for(const compact of [false,true])for(let i=0;i<=1000;i++){
  const p=i/1000,f=derbyExperienceFrame(p,compact),d=derbyDepthFrame(p);
  assert.deepEqual(f,derbyExperienceFrame(p,compact));assert.ok([...Object.values(f),...Object.values(d)].every(Number.isFinite));
  for(const k of ["fieldOpacity","titleOpacity","macroOpacity","detailOpacity","exitShade"])assert.ok(f[k]>=0&&f[k]<=1);
  assert.ok(f.fieldScale>=1&&f.fieldScale<=1.32);assert.ok(d.scale>=.9&&d.scale<=1.001);
 }
 assert.equal(derbyExperienceFrame(0).fieldOpacity,1);assert.equal(derbyExperienceFrame(1).macroOpacity,1);
 assert.equal(derbyExperienceFrame(1).titleOpacity,0);
});
test("Derby uses a bespoke cinematic route and original product capture",async()=>{
 const [s,c,css]=await Promise.all(["app/work/CaseStudy.tsx","app/work/DerbyExperience.tsx","app/work/DerbyExperience.module.css"].map(read));
 assert.match(s,/data\.theme === "hrd" \? <DerbyExperience data=\{data\} nextHref=\{nextHref\} \/>/);
 assert.match(s,/<CrmHeroSequence>\{hero\}<\/CrmHeroSequence>/);
 assert.doesNotMatch(s,/<DerbyFlightChapter|<DerbyHero|<DerbyProductReveal/);
 assert.doesNotMatch(s,/data\.theme !== "hrd"/); // Already narrowed by the dedicated Derby branch.
 assert.match(c,/data-derby-redesign="the-game-within"/);
 assert.match(c,/mountCinema/);assert.match(c,/prefers-reduced-motion: no-preference/);
 assert.match(css,/position:sticky;top:72px/);assert.match(css,/perspective:1800px/);
 assert.match(c,/aria-pressed=\{view===i\}/);assert.match(c,/aria-pressed=\{i===layer\}/);
 assert.match(c,/1900 × 951/);assert.match(c,/views\.slice\(1\)\.map/);assert.match(css,/\.hotspots button/);assert.match(c,/Conceptual responsibilities/);
 for(const id of ["opening-pitch","interface","architecture","overview","engineering","project-notes"])assert.ok(c.includes('id="'+id+'"'));
 assert.doesNotMatch(c,/swingResult|flightModel|requestAnimationFrame|scrollTo\(|preventDefault\(|<canvas|<svg|[←→↑↓↗↘↖↙]/u);
});
test("only Derby receives the redesigned route, not the prior mini games",async()=>{
 for(const slug of ["boomer-automation-crm","home-run-derby","collaborative-pwa","top-set"]){
 const html=await read("out/work/"+slug+"/index.html");
 if(slug==="home-run-derby"){assert.match(html,/data-derby-redesign="the-game-within"/);assert.match(html,/href="\/work\/collaborative-pwa\/"/);assert.doesNotMatch(html,/data-derby-flight="contact-02"|data-derby-plate="at-bat-01"/);}
 else assert.doesNotMatch(html,/data-derby-redesign="the-game-within"/);
 }
});
