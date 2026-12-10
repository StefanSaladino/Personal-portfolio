import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {diamondPose,coverFrame,diamondProgress,diamondChapter,diamondTravel,diamondHandoff} from "../app/work/derby-experience-motion.mjs";
const read=p=>readFile(new URL("../"+p,import.meta.url),"utf8");
test("diamond camera is reversible and never exposes empty photo edges",()=>{
 for(const [w,h] of [[390,740],[768,950],[1440,810],[1920,900]])for(let i=0;i<=1000;i++){
  const p=i/250,pose=diamondPose(p,w<800),f=coverFrame(w,h,pose);
  assert.deepEqual(pose,diamondPose(p,w<800));assert.ok(Object.values(f).every(Number.isFinite));assert.ok(f.width>=w&&f.height>=h);
  assert.ok(f.left<=0&&f.top<=0&&f.left+f.width>=w-1e-7&&f.top+f.height>=h-1e-7);
  assert.ok(pose.aerial>=0&&pose.aerial<=1);
 }
 assert.equal(diamondPose(.99).active,0);assert.equal(diamondPose(1).active,1);
 assert.equal(diamondChapter([-300,130,530,930,1330],126),0);
 assert.equal(diamondChapter([-300,126,530,930,1330],126),1);
 assert.equal(diamondChapter([-1600,-1200,-800,-400,72],126),4);
 assert.equal(diamondPose(0).active,0);assert.equal(diamondPose(4).active,4);
 assert.equal(diamondProgress([72,172,272,372,472]),0);
 assert.equal(diamondProgress([-328,-228,-128,-28,72]),4);
});
test("travel holds during reading and reaches each base without discontinuities",()=>{
 const tops=[0,1200,2400,3600,4800];
 let previous=0;
 for(let scroll=0;scroll<=5000;scroll++){
  const p=diamondTravel(tops.map(v=>v-scroll),126,700);
  assert.ok(p>=previous-1e-9&&p>=0&&p<=4);
  previous=p;
 }
 assert.equal(diamondTravel([0,1200,2400,3600,4800],126,700),0);
 assert.equal(diamondTravel([-1074,126,1326,2526,3726],126,700),1);
 assert.deepEqual(diamondHandoff(0),{field:1,paper:0,left:0,right:0,copy:0});
 assert.deepEqual(diamondHandoff(1),{field:0,paper:1,left:1,right:1,copy:1});
 for(let i=0;i<=1000;i++)assert.ok(Object.values(diamondHandoff(i/1000)).every(v=>Number.isFinite(v)&&v>=0&&v<=1));
});
test("bespoke daylight scorebook uses real imagery and native base navigation",async()=>{
 const [s,c,css]=await Promise.all(["app/work/CaseStudy.tsx","app/work/DerbyExperience.tsx","app/work/DerbyExperience.module.css"].map(read));
 assert.match(s,/data\.theme === "hrd" \? <DerbyExperience data=\{data\} nextHref=\{nextHref\} \/>/);
 assert.doesNotMatch(s,/data\.theme !== "hrd"/);
 assert.match(c,/data-derby-redesign="between-the-lines"/);assert.match(c,/Rogers_Centre.*Toronto_Blue_Jays_stadium\.jpg/);assert.match(c,/Interior_of_Rogers_Centre_.*Roof_Open.*2024\.jpg/);assert.doesNotMatch(c,/Dodger_Stadium|Target_Field_Aerial|Dodger Stadium|Target Field/);assert.match(c,/Tim Gouw, CC0/);assert.match(c,/JFVoll/);
 assert.match(c,/mountCinema/);assert.match(c,/diamondTravel\(anchors\.map/);assert.match(c,/data-derby-handoff="field-to-shared"/);assert.match(c,/Freeze the last photographic frame/);assert.match(c,/Preserve the visible handoff pose/);assert.match(c,/collaborative-pwa-private-blurred\.png/);assert.match(c,/import deviceStyles from "\.\.\/CrmScene\.module\.css"/);assert.match(c,/\(\["warm","cool"\] as const\)\.map/);for(const name of ["deviceSpace","devicePosition","deviceWarm","deviceCool","deviceBody","deviceBack","deviceRail","deviceScreen","deviceGlass","deviceButton"])assert.ok(c.includes("deviceStyles."+name));assert.doesNotMatch(c+css,/deviceLens|deviceMark|deviceRear|handoffPhone/);assert.equal((c.match(/collaborative-pwa-private-blurred\.png/g)||[]).length,1);assert.match(c,/Original shared-home capture on both devices/);assert.match(css,/--collab-left-yaw/);assert.match(css,/--collab-right-yaw/);assert.match(c,/diamondChapter\(anchors\.map/);assert.match(c,/keys\.slice\(2\)/);assert.match(c,/setFieldFailed\(true\)/);assert.match(c,/setAerialFailed\(true\)/);assert.ok(c.indexOf("Inspect original interface details")<c.indexOf("<figure className={styles.capture}>"));assert.doesNotMatch(c,/<\/?footer\b/);assert.equal((c.match(/<div className=\{styles\.leafFoot\}>[^\n]*<\/div>/g)||[]).length,4);assert.match(c,/aria-current=\{active===i\?"location":undefined\}/);
 assert.match(c,/aria-pressed=\{view===i\}/);assert.match(c,/aria-pressed=\{layer===i\}/);
 assert.match(css,/position:sticky;top:72px/);assert.match(css,/prefers-reduced-motion:reduce/);
 for(const id of ["opening-pitch","interface","architecture","overview","engineering","project-notes"])assert.ok(c.includes('id="'+id+'"'));
 assert.doesNotMatch(c,/flightModel|swingResult|<canvas|<svg|scrollTo\(|preventDefault\(|[←→↑↓↗↘↖↙]/u);
});
test("only Derby exports the new design",async()=>{
 for(const slug of ["boomer-automation-crm","home-run-derby","collaborative-pwa","top-set"]){
 const html=await read("out/work/"+slug+"/index.html");
 if(slug==="home-run-derby"){assert.match(html,/data-derby-redesign="between-the-lines"/);assert.match(html,/href="\/work\/collaborative-pwa\/"/);assert.doesNotMatch(html,/data-derby-flight="contact-02"|data-derby-plate="at-bat-01"/);}
 else assert.doesNotMatch(html,/data-derby-redesign="between-the-lines"/);
 }
});
