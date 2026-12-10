import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
const read=p=>readFile(new URL("../"+p,import.meta.url),"utf8");
test("Derby opening film reuses real footage with unobtrusive controls without scroll seeking",async()=>{
 const [s,c,css,h]=await Promise.all(["app/work/CaseStudy.tsx","app/work/DerbyOpeningFilm.tsx","app/work/DerbyOpeningFilm.module.css","app/CrmScene.tsx"].map(read));
 assert.match(s,/data\.theme === "hrd" && <DerbyOpeningFilm \/>/);
 assert.match(s,/id: "opening-pitch", label: "Opening pitch"/);
 assert.equal(c.match(/const FILM="([^"]+)"/)?.[1],h.match(/const DERBY_VIDEO="([^"]+)"/)?.[1]);
 assert.match(c,/muted playsInline preload="none" disablePictureInPicture/);assert.doesNotMatch(c,/<video[^>]*\bcontrols\b/);assert.match(c,/Pause film/);assert.match(c,/Replay film/);
 assert.match(c,/IntersectionObserver/);
 assert.match(c,/prefers-reduced-motion: reduce/);
 assert.match(c,/document\.hidden/);
 assert.match(c,/observer\.disconnect/);
 assert.match(c,/clip\.pause\(\)/);
 assert.match(c,/attempted=true/);
 assert.match(c,/setFailed\(true\)/);
 assert.match(c,/Not gameplay/);
 assert.doesNotMatch(c,/currentTime\s*=|requestAnimationFrame|scrollTo\(|preventDefault\(|<canvas|<svg|[←→↑↓↗↘↖↙]/u);
 assert.match(css,/aspect-ratio:16\/8\.8/);assert.match(css,/aspect-ratio:4\/3/);
 assert.match(css,/object-fit:cover/);assert.ok(s.indexOf("<DerbyOpeningFilm />")<s.indexOf("<nav className="));
});
test("opening film export is limited to Derby and preserves normal chapter links",async()=>{
 for(const slug of ["boomer-automation-crm","home-run-derby","collaborative-pwa","top-set"]){
  const html=await read("out/work/"+slug+"/index.html");
  if(slug==="home-run-derby"){
   assert.match(html,/<figure[^>]*data-derby-opening="r04-11"/);
   assert.match(html,/id="opening-pitch"/);assert.match(html,/href="#opening-pitch"/);
   assert.match(html,/src="\/software-media\/derby\/swing\.mp4"/);
   assert.match(html,/id="interface"/);
  }else assert.doesNotMatch(html,/<figure[^>]*data-derby-opening="r04-11"/);
 }
});
