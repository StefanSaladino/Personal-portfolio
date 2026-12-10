import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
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
test("R04.17 exports only the Collaborative hero",async()=>{
 for(const slug of ["boomer-automation-crm","home-run-derby","collaborative-pwa","top-set"]){
  const html=await read("out/work/"+slug+"/index.html");
  if(slug==="collaborative-pwa"){assert.match(html,/data-collab-case-hero="r04-17"/);assert.match(html,/id="case-title"/);assert.match(html,/id="overview"/);}
  else assert.doesNotMatch(html,/data-collab-case-hero="r04-17"/);
 }
});
