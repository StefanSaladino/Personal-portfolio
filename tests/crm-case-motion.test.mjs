import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {crmCaseFrame} from "../app/work/crm-case-motion.mjs";
const read=p=>readFile(new URL("../"+p,import.meta.url),"utf8");
test("opening matches approved still, then approaches, opens and holds; reversible on both layouts",()=>{
 for(const compact of [false,true]){
  assert.deepEqual(crmCaseFrame(0,compact),{blend:0,spread:0,scale:1,x:0});
  assert.equal(crmCaseFrame(1,compact).blend,1);
  assert.equal(crmCaseFrame(1,compact).spread,compact?20:27);
  assert.deepEqual(crmCaseFrame(.73,compact),crmCaseFrame(1,compact));
  assert.deepEqual(crmCaseFrame(-1,compact),crmCaseFrame(0,compact));
  assert.deepEqual(crmCaseFrame(2,compact),crmCaseFrame(1,compact));
  let previous=crmCaseFrame(0,compact);
  for(let i=0;i<=1000;i++){
   const p=i/1000,f=crmCaseFrame(p,compact);
   assert.deepEqual(f,crmCaseFrame(p,compact));
   assert.ok(f.blend>=previous.blend&&f.blend<=1);
   assert.ok(f.spread>=previous.spread&&f.spread<=(compact?20:27));
   assert.ok(f.scale>=1&&f.scale<=1.086);
   assert.ok(Math.abs(f.x)<=2.3);
   previous=f;
  }
 }
});
test("uses same photograph and masks, accessible static fallback, existing demand-driven lifecycle",async()=>{
 const [s,a,c,h,m]=await Promise.all(["app/work/CrmHeroSequence.tsx","app/work/CrmHeroArtwork.tsx","app/work/CaseStudy.module.css","app/CrmScene.tsx","app/work/CaseStudy.tsx"].map(read));
 assert.match(s,/mountCinema/);
 assert.match(s,/prefers-reduced-motion: reduce/);
 assert.match(s,/window\.location\.hash/);
 assert.match(s,/window\.innerHeight-72/);
 assert.match(s,/observer\?\.disconnect/);
 assert.match(s,/inset:\(\)=>72/);
 assert.match(a,/aria-hidden="true" focusable="false"/);
 const masks=x=>x.slice(x.indexOf("const TOP="),x.indexOf("\n];",x.indexOf("const LAYERS="))+3);
 assert.equal(masks(a),masks(h));
 assert.match(c,/\.crmExploded \{ display:none/);
 assert.match(c,/\.crmHero\[data-cinema-ready="true"\]/);
 assert.match(m,/data\.theme === "crm" \? <CrmHeroSequence>/);
 assert.doesNotMatch(s,/requestAnimationFrame\(|preventDefault\(|scrollTo\(|setTimeout\(/);
});
