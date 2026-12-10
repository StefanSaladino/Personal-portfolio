import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {collabCaseFrame,collabFlowProgress} from "../app/work/collab-case-motion.mjs";
const read=p=>readFile(new URL("../"+p,import.meta.url),"utf8");
test("R04.17 uses approved homepage devices and original private-redacted capture",async()=>{
 const [s,c,css,home]=await Promise.all(["app/work/CaseStudy.tsx","app/work/CollabHero.tsx","app/work/CollabHero.module.css","app/CrmScene.tsx"].map(read));
 assert.match(s,/data\.theme === "collab" \? <CollabHero data=\{data\} \/> : hero/);
 assert.match(s,/<DerbyExperience data=\{data\} nextHref=\{nextHref\} \/>/);
 assert.match(c,/data-collab-case-hero="r04-17"/);
 assert.match(c,/The space<br\/>between us/);
 assert.match(c,/collaborative-pwa-private-blurred\.png/);
 assert.match(c,/Original shared-home capture on both devices/);
 assert.match(c,/Private names redacted/);
 assert.match(c,/\(\["warm","cool"\] as const\)\.map/);
 for(const name of ["deviceSpace","devicePosition","deviceWarm","deviceCool","deviceBody","deviceBack","deviceRail","deviceScreen","deviceGlass","deviceButton"]){assert.ok(c.includes("deviceStyles."+name));assert.ok(home.includes("styles."+name));}
 assert.match(css,/prefers-reduced-motion:no-preference/);
 assert.match(css,/max-width:760px/);
 assert.doesNotMatch(c+css,/deviceLens|deviceMark|deviceRear|<canvas|<svg|scrollTo\(|preventDefault\(|[←→↑↓↗↘↖↙]/u);
});
test("R04.18 independent scroll choreography is finite, reversible and settles face-on",()=>{
 for(const compact of [false,true]){
  let warm=0,cool=0;
  for(let i=0;i<=1000;i++){
   const p=i/1000,f=collabCaseFrame(p,compact);
   assert.deepEqual(f,collabCaseFrame(p,compact));
   assert.ok(Object.values(f).filter(v=>typeof v==="number").every(Number.isFinite));
   assert.ok(f.warm>=warm&&f.cool>=cool&&f.warm<=1&&f.cool<=1);
   assert.ok(f.warmOpacity>=.65&&f.coolOpacity>=.65&&f.warmOpacity<=1&&f.coolOpacity<=1);
   warm=f.warm;cool=f.cool;
  }
  const early=collabCaseFrame(.18,compact),rest=collabCaseFrame(1,compact);
  assert.ok(early.warm>early.cool);assert.equal(rest.settled,true);assert.ok(rest.warmYaw===0&&rest.coolYaw===0&&rest.warmX===0&&rest.coolX===0);
 }
 assert.deepEqual(collabCaseFrame(NaN),collabCaseFrame(0));
});
test("R04.18 retains a static fallback and only pins a fitting stage",async()=>{
 const [c,css]=await Promise.all(["app/work/CollabHero.tsx","app/work/CollabHero.module.css"].map(read));
 assert.match(c,/data-collab-case-sequence="r04-18"/);
 assert.match(c,/mountCinema/);assert.match(c,/window\.location\.hash/);
 assert.match(c,/stage\.getBoundingClientRect\(\)\.height<=window\.innerHeight-72\+2/);
 assert.match(c,/createStyleCache/);assert.match(c,/data-collab-refinement="visible-travel"/);assert.match(c,/productRun:t/);assert.match(c,/mode==="product"\?88:72/);assert.match(css,/data-collab-motion="product"\] \.productStage\{position:sticky;top:88px/);assert.match(css,/overflow:clip/);assert.match(c,/observer\?\.disconnect/);
 assert.match(css,/data-collab-motion="pinned"/);assert.match(css,/transform-style:flat/);
 assert.doesNotMatch(c+css,/requestAnimationFrame|scrollTo\(|preventDefault\(|<svg|<canvas/);
});
test("R04.18R flow fallback retains rotation until product is substantially visible",()=>{
 for(const [h,v] of [[320,440],[400,800],[500,900]]){
  assert.equal(collabFlowProgress(v,h,v),0);
  assert.equal(collabFlowProgress(-h,h,v),1);
  let prev=0;
  for(let top=v;top>=-h;top--){
   const p=collabFlowProgress(top,h,v);
   assert.ok(p>=prev&&p>=0&&p<=1);prev=p;
  }
 }
});
test("R04.17 exports only the Collaborative hero",async()=>{
 for(const slug of ["boomer-automation-crm","home-run-derby","collaborative-pwa","top-set"]){
  const html=await read("out/work/"+slug+"/index.html");
  if(slug==="collaborative-pwa"){assert.match(html,/data-collab-case-hero="r04-17"/);assert.match(html,/data-collab-case-sequence="r04-18"/);assert.match(html,/data-collab-refinement="visible-travel"/);assert.match(html,/id="case-title"/);assert.match(html,/id="overview"/);}
  else assert.doesNotMatch(html,/data-collab-case-hero="r04-17"/);
 }
});
