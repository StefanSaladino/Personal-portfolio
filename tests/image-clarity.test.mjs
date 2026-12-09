import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
test("display image preserves the same photographic mask source for assembly and separation",async()=>{
 const [s,c,m,asset,p]=await Promise.all(["app/CrmScene.tsx","app/CrmScene.module.css","tools/prepare-crm-display.mjs","public/software-media/crm/monolith-display.webp","package.json"].map(p=>readFile(new URL("../"+p,import.meta.url))));
 assert.match(s.toString(),/monolith-display\.webp/);
 assert.equal(s.toString().match(/href=\{PHOTO\}/g)?.length,2);
 assert.match(s.toString(),/src=\{PHOTO\} width=\{2400\} height=\{1350\}/);
 assert.equal(asset.subarray(0,4).toString(),"RIFF");
 assert.equal(asset.subarray(8,12).toString(),"WEBP");
 assert.ok(asset.length<=600*1024);
 assert.match(m.toString(),/lanczos3/);
 assert.match(p.toString(),/prepare-crm-display/);
 assert.match(s.toString(),/collaborative-pwa-private-blurred\.png/);
 assert.match(s.toString(),/top-set-active-workout\.jpeg/);
 assert.match(c.toString(),/\.deviceGlass\{background:linear-gradient\(124deg,#ffffff0b/);
 assert.match(s.toString(),/derbyShot\.setActive\(derbyActive\)/);
 assert.match(s.toString(),/trainingShot\?\.setActive\(trainingActive\)/);
});
