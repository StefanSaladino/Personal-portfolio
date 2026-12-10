import test from "node:test";
import assert from "node:assert/strict";
import {createHash} from "node:crypto";
import {readFile} from "node:fs/promises";
import {displayPose} from "../app/cinema/phone-display.mjs";
test("the verified original-resolution asset is used directly in assembly and both SVG layers",async()=>{
 const [s,c,asset,p]=await Promise.all(["app/CrmScene.tsx","app/CrmScene.module.css","public/software-media/crm/monolith-master.webp","package.json"].map(p=>readFile(new URL("../"+p,import.meta.url))));
 assert.equal(createHash("sha256").update(asset).digest("hex"),"9d3927fc44a57270ba00fe53bfd941b12332a2bfc59b7f0688d26b5005db4e08");
 assert.equal(asset.subarray(0,4).toString(),"RIFF");
 assert.equal(asset.subarray(8,12).toString(),"WEBP");
 assert.equal(asset.subarray(12,16).toString(),"VP8 ");
 assert.equal(asset.readUInt16LE(26)&0x3fff,1672);
 assert.equal(asset.readUInt16LE(28)&0x3fff,940);
 assert.match(s.toString(),/monolith-master\.webp/);assert.equal(s.toString().match(/href=\{PHOTO\}/g)?.length,2);
 assert.match(s.toString(),/src=\{PHOTO\} width=\{1672\} height=\{940\}/);
 assert.doesNotMatch(p.toString(),/prepare-crm-display/);
 assert.match(s.toString(),/collaborative-pwa-private-blurred\.png/);assert.match(s.toString(),/top-set-active-workout\.jpeg/);
 assert.match(c.toString(),/data-flat-screen/);assert.match(s.toString(),/derbyShot\.setActive\(derbyActive\)/);assert.match(s.toString(),/trainingShot\?\.setActive\(trainingActive\)/);
});
test("phone screen settles face-on on desktop but retains edge-on screen exchange and original compact poses",()=>{
 const c={left:1,right:1,leftYaw:-12,rightYaw:12},sync={focus:0},w={phoneScale:1};
 const a=displayPose(c,{q:0,yaw:12,scale:1},sync,w);
 assert.equal(a.warmYaw,0);assert.equal(a.coolYaw,0);assert.ok(a.warmFlat&&a.coolFlat);
 const mid=displayPose(c,{q:.44,yaw:88,scale:1.1},sync,w);
 assert.equal(mid.coolYaw,88);assert.equal(mid.coolFlat,false);
 const end=displayPose(c,{q:1,yaw:-8,scale:1.16},sync,w);
 assert.equal(end.coolYaw,0);assert.equal(end.coolScale,1.16);assert.ok(end.coolFlat);
 const mobile=displayPose(c,{q:1,yaw:-8,scale:1.24},sync,w,true);
 assert.equal(mobile.warmYaw,-12);assert.equal(mobile.coolYaw,-8);assert.equal(mobile.warmFlat,false);assert.equal(mobile.coolFlat,false);
 for(let i=0;i<=1000;i++){const q=i/1000;const f=displayPose({left:q,right:q,leftYaw:-85+73*q,rightYaw:85-73*q},{q:0,yaw:12,scale:1},{focus:q},w);assert.ok(f.warmYaw>=-85&&f.warmYaw<=0);assert.ok(f.coolYaw>=0&&f.coolYaw<=85);assert.equal(f.coolFlat,q===1);}
});
