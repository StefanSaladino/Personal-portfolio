import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
const read=p=>readFile(new URL("../"+p,import.meta.url),"utf8");
test("responsive chapter selectors outrank the shared section padding",async()=>{
 const [base,hero,closing,collab,derby]=await Promise.all(["app/work/CaseStudy.module.css","app/work/TopSetHero.module.css","app/work/TopSetClosing.module.css","app/work/CollabClosing.module.css","app/work/DerbyExperience.module.css"].map(read));
 assert.match(base,/\.foundation:global\(\.case-study\) section/);
 assert.match(hero,/:global\(\.case-study\[data-case-theme="topset"\]\) \.hero\{padding:0/);
 assert.match(closing,/:global\(\.case-study\[data-case-theme="topset"\]\) \.epilogue\{padding:0/);
 assert.match(collab,/:global\(\.case-study\[data-case-theme="collab"\]\) \.handoff\{padding:0/);
 assert.match(derby,/:global\(\.case-study\) \.experience \.leg/);
 assert.match(derby,/scroll-margin-top:var\(--nav-h\)/);
 assert.doesNotMatch(derby,/scroll-margin-top:calc\(72px \+ var\(--nav-h\)\)/);
 assert.match(derby,/max-height:559px/);
});
test("Top Set exhibits reflow at portrait aspect ratios as well as narrow widths",async()=>{
 for(const name of ["Workout","Progress","Competition","Recovery","Architecture","Engineering"]){
  const css=await read("app/work/TopSet"+name+"Chapter.module.css");
  assert.match(css,/:global\(\.case-study\[data-case-theme="topset"\]\) \.chapter/);
  assert.match(css,/@media\(max-width:(760|850)px\),\(max-aspect-ratio:4\/5\)/);
 }
 const global=await read("app/globals.css");
 assert.match(global,/max-height:520px\)\{html\{scroll-padding-top:60px/);
 assert.match(global,/max-width:400px/);
 assert.match(global,/max-height:550px\) and \(orientation:landscape\)/);
});
