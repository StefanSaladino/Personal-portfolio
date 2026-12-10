import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {collabCaseFrame} from "../app/work/collab-case-motion.mjs";
const read=p=>readFile(new URL("../"+p,import.meta.url),"utf8");
test("Collaborative retains the approved homepage frames and authentic capture",async()=>{
 const [s,c,css,home]=await Promise.all(["app/work/CaseStudy.tsx","app/work/CollabHero.tsx","app/work/CollabHero.module.css","app/CrmScene.tsx"].map(read));
 assert.match(s,/data\.theme === "collab" \? <CollabHero data=\{data\} \/> : hero/);
 assert.match(s,/<DerbyExperience data=\{data\} nextHref=\{nextHref\} \/>/);
 assert.match(c,/data-collab-case-hero="r04-17"/);
 assert.match(c,/The space <br\/>between us/);
 assert.match(c,/collaborative-pwa-private-blurred\.png/);
 assert.match(c,/Original shared-home capture on both devices/);
 assert.match(c,/Private names redacted/);
 assert.match(c,/\(\["warm","cool"\] as const\)\.map/);
 for(const name of ["deviceSpace","devicePosition","deviceWarm","deviceCool","deviceBody","deviceBack","deviceRail","deviceScreen","deviceGlass","deviceButton"]){assert.ok(c.includes("deviceStyles."+name));assert.ok(home.includes("styles."+name));}
 assert.doesNotMatch(c+css,/deviceLens|deviceMark|deviceRear|<canvas|<svg|scrollTo\(|preventDefault\(|[←→↑↓↗↘↖↙]/u);
});
test("R04.18R2 uses a standalone sticky scene and real following runway, never padding",async()=>{
 const [c,css]=await Promise.all(["app/work/CollabHero.tsx","app/work/CollabHero.module.css"].map(read));
 assert.match(c,/data-collab-refinement="dedicated-device-scene"/);
 assert.match(c,/track:run,stage:screen,inset:\(\)=>72/);
 assert.match(c,/ref=\{scene\} className=\{styles\.scene\}/);
 assert.match(c,/<\/figure>\s*<\/div>\s*<div className=\{styles\.runway\} aria-hidden="true"\/>/);
 assert.match(css,/\.hero:global\(\.case-hero\)\{[^}]*overflow:visible/);
 assert.match(css,/\.runway\{display:none\}/);
 assert.match(css,/\.scene\{position:sticky;top:72px;height:calc\(100svh - 72px\)/);
 assert.match(css,/\.runway\{display:block;height:clamp\(340px,62svh,600px\)/);
 assert.match(c,/window\.location\.hash/);
 assert.match(c,/prefers-reduced-motion: no-preference/);
 assert.match(css,/transform-style:flat/);
 assert.doesNotMatch(c+css,/productTrack|padding-bottom:clamp\(320px|requestAnimationFrame|scrollTo\(|preventDefault\(/);
});
test("R04.18R2 converges and holds both phones front-facing",()=>{
 for(const compact of [false,true]){
  let warm=0,cool=0;
  for(let i=0;i<=1000;i++){
   const p=i/1000,f=collabCaseFrame(p,compact);
   assert.deepEqual(f,collabCaseFrame(p,compact));
   assert.ok(Object.values(f).filter(v=>typeof v==="number").every(Number.isFinite));
   assert.ok(f.warm>=warm&&f.cool>=cool&&f.warm<=1&&f.cool<=1);
   assert.ok(Math.abs(f.warmX)<=8&&Math.abs(f.coolX)<=8&&Math.abs(f.warmY)<=12&&Math.abs(f.coolY)<=12);
   warm=f.warm;cool=f.cool;
  }
  assert.ok(collabCaseFrame(.12,compact).warm>collabCaseFrame(.12,compact).cool);
  const rest=collabCaseFrame(1,compact);assert.ok(rest.settled&&rest.warmYaw===0&&rest.coolYaw===0&&rest.warmX===0&&rest.coolX===0&&rest.warmY===0&&rest.coolY===0);
 }
 assert.deepEqual(collabCaseFrame(NaN),collabCaseFrame(0));
});
test("only Collaborative exports the new device scene",async()=>{
 for(const slug of ["boomer-automation-crm","home-run-derby","collaborative-pwa","top-set"]){
  const html=await read("out/work/"+slug+"/index.html");
  if(slug==="collaborative-pwa"){assert.match(html,/data-collab-case-hero="r04-17"/);assert.match(html,/data-collab-case-sequence="r04-18"/);assert.match(html,/data-collab-refinement="dedicated-device-scene"/);assert.match(html,/id="case-title"/);assert.match(html,/id="overview"/);}
  else assert.doesNotMatch(html,/data-collab-refinement="dedicated-device-scene"/);
 }
});
