import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {pitchPlan,swingResult,meterPosition,CONTACT_WINDOW_MS} from "../app/work/derby-pitch.mjs";
const read=p=>readFile(new URL("../"+p,import.meta.url),"utf8");
test("pitch challenge is deterministic and reports actual input offsets",()=>{
 for(let i=0;i<1000;i++){
  const p=pitchPlan(i);
  assert.ok(p.release>0&&p.contact>p.release&&p.total>p.contact);
  assert.equal(swingResult(p.contact,p.contact).kind,"contact");
  assert.equal(swingResult(p.contact-CONTACT_WINDOW_MS,p.contact).kind,"contact");
  assert.equal(swingResult(p.contact+CONTACT_WINDOW_MS+1,p.contact).kind,"late");
  assert.equal(swingResult(p.contact-CONTACT_WINDOW_MS-1,p.contact).kind,"early");
  assert.equal(meterPosition(0),50);
 }
 assert.equal(meterPosition(-900),0);assert.equal(meterPosition(900),100);
});
test("real photographs and interactive exhibit are scoped to Derby",async()=>{
 const [s,h,c,p]=await Promise.all(["app/work/CaseStudy.tsx","app/work/DerbyHero.tsx","app/work/DerbyHero.module.css","app/work/DerbyProductReveal.tsx"].map(read));
 assert.match(s,/data\.theme === "hrd" \? <DerbyHero data=\{data\} \/>/);
 assert.match(s,/<CrmHeroSequence>\{hero\}<\/CrmHeroSequence>/);
 assert.match(h,/data-derby-plate="at-bat-01"/);
 assert.match(h,/node\.animate\(frames/);assert.match(h,/animation\.current\?\.currentTime/);
 assert.match(h,/swingResult\(t,plan\.current\.contact\)/);
 assert.match(h,/Step into the box/);assert.match(h,/Pitch taken/);assert.match(h,/role="status"/);
 assert.match(h,/IntersectionObserver/);assert.match(h,/document\.hidden/);
 assert.match(h,/prefers-reduced-motion: reduce/);assert.match(c,/prefers-reduced-motion:reduce/);
 assert.match(h,/CC BY-SA 2.0/);assert.match(h,/Thomson200, CC0/);
 assert.match(h,/not a rule taken from the game engine/);
 assert.doesNotMatch(h+c,/DerbyOpeningFilm|mountCinema|<video|<canvas|<svg|position:sticky|requestAnimationFrame|scrollTo\(|preventDefault\(/);
 assert.match(p,/1900 × 951/);
});
test("only Derby export has at-bat exhibit, authentic interface remains",async()=>{
 for(const slug of ["boomer-automation-crm","home-run-derby","collaborative-pwa","top-set"]){
  const html=await read("out/work/"+slug+"/index.html");
  if(slug==="home-run-derby"){
   assert.match(html,/data-derby-plate="at-bat-01"/);
   assert.match(html,/id="opening-pitch"/);assert.match(html,/id="interface"/);
   assert.doesNotMatch(html,/data-derby-laboratory="anatomy-01"|data-derby-sequence="r04-11r2"/);
  }else assert.doesNotMatch(html,/data-derby-plate="at-bat-01"/);
 }
});
