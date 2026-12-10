import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
const read=p=>readFile(new URL("../"+p,import.meta.url),"utf8");

test("R04.25 isolates Top Set opening and reuses authentic media",async()=>{
 const [s,c,css]=await Promise.all(["app/work/CaseStudy.tsx","app/work/TopSetHero.tsx","app/work/TopSetHero.module.css"].map(read));
 assert.match(s,/const hero = data\.theme === "topset" \? <TopSetHero data=\{data\} \/> : \(/);
 assert.match(s,/data\.theme === "collab" \? <CollabHero data=\{data\} \/> : hero/);
 assert.match(s,/<CollabClosing href=\{nextHref\} label=\{data.nextLabel\} \/>/);
 assert.match(c,/id="case-title"/);
 assert.match(c,/data-topset-case-hero="r04-25"/);
 for(const asset of ["/software-media/top-set/gym.jpg","/software-media/top-set/bench.mp4","/projects/top-set-active-workout.jpeg"])assert.ok(c.includes(asset));
 assert.match(c,/width=\{1007\} height=\{2047\}/);
 assert.match(c,/muted playsInline loop preload="none"/);
 assert.match(c,/new IntersectionObserver/);
 assert.match(c,/entry\.intersectionRatio>=\.25/);
 assert.match(c,/visibilitychange/);
 assert.match(c,/prefers-reduced-motion: no-preference/);
 assert.match(c,/Pause training film/);
 assert.match(c,/Play training film/);
 assert.match(c,/node\.pause\(\)/);
 assert.match(c,/setFailed\(true\)/);
 assert.match(c,/observer\?\.disconnect\(\)/);
 assert.match(c,/not a record of the stock athlete/);
 assert.doesNotMatch(c,/<canvas|<svg|currentTime\s*=|requestAnimationFrame|scrollTo\(|preventDefault\(|[←→↑↓↗↘↖↙]/u);
 assert.match(css,/prefers-reduced-motion:reduce/);
 assert.match(css,/max-width:760px/);
 assert.doesNotMatch(css,/position:sticky|animation-timeline/);
});
test("static export isolates the new opening and retains Top Set chapter anchors",async()=>{
 for(const slug of ["boomer-automation-crm","home-run-derby","collaborative-pwa","top-set"]){
  const html=await read("out/work/"+slug+"/index.html");
  if(slug==="top-set"){
   assert.match(html,/<div[^>]*data-topset-case-hero="r04-25"/);
   assert.match(html,/id="case-title"/);
   assert.match(html,/href="#overview"/);
   assert.match(html,/id="interface"/);
   assert.match(html,/The work behind the weight/);
  }else assert.doesNotMatch(html,/<div[^>]*data-topset-case-hero="r04-25"/);
 }
});
