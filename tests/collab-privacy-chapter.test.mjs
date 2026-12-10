import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {INITIAL,ANSWERS,privacyEvent,perspective} from "../app/work/collab-privacy-demo.mjs";
const read=p=>readFile(new URL("../"+p,import.meta.url),"utf8");
test("local example enforces stage order and models withheld prediction",()=>{
 assert.equal(perspective(INITIAL,"partner").prediction,null);
 assert.equal(perspective(INITIAL,"owner").prediction,"Espresso");
 assert.equal(privacyEvent(INITIAL,"submit","Tea"),INITIAL);
 const active=privacyEvent(INITIAL,"accept");
 assert.equal(perspective(active,"owner").canSubmit,false);
 assert.equal(perspective(active,"partner").canSubmit,true);
 assert.equal(perspective(active,"partner").prediction,null);
 for(const answer of ANSWERS){const end=privacyEvent(active,"submit",answer);for(const role of ["owner","partner"]){const p=perspective(end,role);assert.equal(p.prediction,"Espresso");assert.equal(p.submitted,answer);assert.equal(p.exactMatch,answer==="Espresso");assert.equal(p.settlement,"awaiting_confirmation");assert.equal(p.canSubmit,false);}assert.equal(privacyEvent(end,"submit","Tea"),end);}
 assert.equal(privacyEvent(active,"submit","invalid"),active);
 assert.equal(privacyEvent(active,"reset"),INITIAL);
});
test("R04.21 preserves original synchronization and adds a local privacy story",async()=>{
 const [s,c,css]=await Promise.all(["app/work/CaseStudy.tsx","app/work/CollabPrivacyChapter.tsx","app/work/CollabPrivacyChapter.module.css"].map(read));
 assert.match(s,/data\.theme === "collab" && <CollabSyncChapter src=\{data.imageSrc\} \/>/);
 assert.match(s,/data\.theme === "collab" && <CollabPrivacyChapter src=\{data.imageSrc\} \/>/);
 assert.match(c,/data-collab-privacy="r04-21"/);assert.match(c,/id="privacy"/);assert.match(c,/No live account/);
 assert.match(c,/aria-pressed/);assert.match(c,/aria-live="polite"/);
 assert.match(c,/Settlement awaiting confirmation/);
 assert.match(css,/prefers-reduced-motion:reduce/);
 assert.doesNotMatch(c+css,/<svg|<canvas|fetch\(|supabase\.from|scrollTo\(|preventDefault\(/);
});
test("privacy chapter exported only on Collaborative",async()=>{
 for(const slug of ["boomer-automation-crm","home-run-derby","collaborative-pwa","top-set"]){const html=await read("out/work/"+slug+"/index.html");if(slug==="collaborative-pwa"){assert.match(html,/data-collab-privacy="r04-21"/);assert.match(html,/href="#privacy"/);}else assert.doesNotMatch(html,/data-collab-privacy="r04-21"/);}
});
