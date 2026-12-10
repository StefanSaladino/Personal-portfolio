import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {derbyOpeningPhase,derbyCamera} from "../app/work/derby-opening-phase.mjs";
const read=p=>readFile(new URL("../"+p,import.meta.url),"utf8");
test("one reversible sequence: stadium, film, genuine game capture",async()=>{
 const [s,h,c,f,p,css]=await Promise.all(["app/work/CaseStudy.tsx","app/work/DerbyHero.tsx","app/work/DerbyHero.module.css","app/work/DerbyOpeningFilm.tsx","app/work/DerbyProductReveal.tsx","app/work/DerbyProductReveal.module.css"].map(read));
 assert.match(s,/data\.theme === "hrd" \? <DerbyHero data=\{data\} \/>/);
 assert.match(s,/<CrmHeroSequence>\{hero\}<\/CrmHeroSequence>/);
 assert.ok(s.indexOf("<DerbyProductReveal data={data} />")<s.indexOf('<nav className="case-chapters"'));
 assert.match(h,/data-derby-sequence="r04-11r2"/);
 assert.match(h,/Ballpark photo: Keiteay · CC0/);
 assert.match(h,/mountCinema/);
 assert.match(h,/dispose\(\)\{setVisible\(false\);/);
 assert.match(h,/active=\{motion&&visible&&phase==="film"\}/);
 assert.match(f,/IntersectionObserver/);
 assert.match(h,/prefers-reduced-motion: no-preference/);
 assert.match(c,/position:sticky;top:72px/);
 assert.match(c,/data-derby-phase="film"/);
 assert.match(c,/data-derby-phase="game"/);
 assert.match(f,/muted playsInline preload="none"/);
 assert.match(f,/clip\.pause\(\)/);
 assert.match(f,/document\.hidden/);
 assert.match(f,/Pause film/);
 assert.match(f,/Replay film/);assert.match(f,/Full frame/);assert.match(h,/derbyCamera\(progress\)/);assert.match(h,/gameEnvironment/);
 assert.doesNotMatch(h+f,/currentTime\s*=|requestAnimationFrame|scrollTo\(|preventDefault\(|<canvas|<svg|[←→↑↓↗↘↖↙]/u);
 assert.match(p,/1900 × 951/);
 assert.match(p,/box:\[430,142,755,250\]/);
 assert.match(p,/box:\[430,406,748,177\]/);
 assert.match(p,/box:\[430,603,748,141\]/);
 assert.match(css,/max-width:none/);
 assert.match(css,/\.wide\{display:none\}/);assert.match(css,/animation-timeline:view\(\)/);assert.match(css,/margin-inline:calc\(-1 \* var\(--case-gutter\)\)/);
 assert.match(p,/data-derby-product="r04-12"/);
 assert.equal(derbyOpeningPhase(0),"stadium");
 assert.equal(derbyOpeningPhase(.199),"stadium");
 assert.equal(derbyOpeningPhase(.2),"film");
 assert.equal(derbyOpeningPhase(.739),"film");
 assert.equal(derbyOpeningPhase(.74),"game");
 assert.equal(derbyOpeningPhase(1),"game");
 assert.equal(derbyOpeningPhase(.3),"film");
 assert.equal(derbyOpeningPhase(NaN),"stadium");
 assert.equal(derbyCamera(0).stadiumScale,1);assert.equal(derbyCamera(.2).titleOpacity,.36);assert.equal(derbyCamera(1).gameScale,1);
 for(let i=0;i<=1000;i++){const c=derbyCamera(i/1000);assert.ok(Object.values(c).every(Number.isFinite));assert.ok(c.stadiumScale>=1&&c.stadiumScale<=1.09);assert.ok(c.gameScale>=.94&&c.gameScale<=1);}
 assert.deepEqual(derbyCamera(.82),derbyCamera(.82));
});
test("Derby export contains the sequence and all three original interface details",async()=>{
 for(const slug of ["boomer-automation-crm","home-run-derby","collaborative-pwa","top-set"]){
  const html=await read("out/work/"+slug+"/index.html");
  if(slug==="home-run-derby"){
   assert.match(html,/data-derby-sequence="r04-11r2"/);
   assert.match(html,/data-derby-opening="r04-11"/);
   assert.match(html,/data-derby-product="r04-12"/);
   assert.match(html,/id="opening-pitch"/);assert.match(html,/id="interface"/);
   for(const id of ["player","practice","stadium"])assert.ok(html.includes('data-interface-detail="'+id+'"'));
  }else assert.doesNotMatch(html,/data-derby-sequence="r04-11r2"|data-derby-product="r04-12"/);
 }
});
