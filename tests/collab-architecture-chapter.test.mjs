import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
const read=p=>readFile(new URL("../"+p,import.meta.url),"utf8");
test("R04.22 integrates only in Collaborative and preserves other chapters",async()=>{
 const s=await read("app/work/CaseStudy.tsx");
 assert.match(s,/data.theme === "crm" \? <CrmTenancyChapter \/> : data.theme === "collab" \? <CollabArchitectureChapter \/>/);
 assert.match(s,/<CollabSyncChapter src=\{data.imageSrc\} \/>/);
 assert.match(s,/<CollabPrivacyChapter src=\{data.imageSrc\} \/>/);
});
test("R04.22 provides three distinct source-grounded traces with four layers each",async()=>{
 const [c,d,css]=await Promise.all(["app/work/CollabArchitectureChapter.tsx","app/work/collab-architecture-traces.ts","app/work/CollabArchitectureChapter.module.css"].map(read));
 assert.deepEqual([...d.matchAll(/id:"([^"]+)"/g)].map(x=>x[1]),["shared","note","prediction"]);
 for(const layer of ["Identity","Membership","Storage","Response"])assert.equal([...d.matchAll(new RegExp('name:"'+layer+'"','g'))].length,3);
 for(const token of ["is_couple_member","claim_next_login_note","FOR UPDATE SKIP LOCKED","supabase_realtime","get_hidden_bet_states","bet_hidden_answers"])assert.ok(d.includes(token));
 assert.match(c,/id="architecture"/);
 assert.match(c,/aria-pressed=\{selected===index\}/);
 assert.match(c,/aria-current=\{step===index\?"step":undefined\}/);
 assert.match(c,/setStep\(0\)/);
 assert.match(c,/Not a live query/);
 assert.doesNotMatch(c,/<img|<svg|fetch\(/);
 assert.match(css,/prefers-reduced-motion:reduce/);
 assert.match(css,/max-width:760px/);
});
