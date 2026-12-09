// Fetch a licensed source into the static export at build time. Never publish HTML as MP4.
import {mkdir,readFile,writeFile,rename,unlink} from "node:fs/promises";
import {dirname} from "node:path";
const dest="public/software-media/derby/swing.mp4";
const isMP4=b=>b.length>100000&&b.subarray(4,8).toString()==="ftyp";
const max=25*1024*1024;
const sources=[
 {page:"https://mixkit.co/free-stock-video/batter-hits-a-baseball-853/",host:"assets.mixkit.co",id:"853",urls:["https://assets.mixkit.co/videos/preview/mixkit-batter-hits-a-baseball-853-large.mp4","https://assets.mixkit.co/active_storage/video/853/preview.mp4","https://assets.mixkit.co/videos/853/853-720.mp4"]},
 {page:"https://www.pexels.com/video/dynamic-nighttime-baseball-game-action-scene-33930470/",host:"videos.pexels.com",id:"33930470",urls:["https://www.pexels.com/download/video/33930470/"]}
];
async function download(url,referer){
 const res=await fetch(url,{redirect:"follow",signal:AbortSignal.timeout(12000),headers:{"User-Agent":"Mozilla/5.0","Referer":referer}});
 if(!res.ok||!res.body)throw Error("HTTP "+res.status);
 const declared=Number(res.headers.get("content-length"));if(declared>max)throw Error("oversized source");
 const reader=res.body.getReader(),chunks=[];let size=0;
 try{while(true){const {done,value}=await reader.read();if(done)break;size+=value.length;if(size>max)throw Error("oversized source");chunks.push(Buffer.from(value));}}finally{await reader.cancel().catch(()=>{});}
 const bytes=Buffer.concat(chunks);
 if(!isMP4(bytes))throw Error("not an MP4");
 await mkdir(dirname(dest),{recursive:true});await writeFile(dest+".tmp",bytes);await rename(dest+".tmp",dest);
 console.log("[derby-media] validated "+size+" bytes from "+url);
}
async function run(){
 try{if(isMP4(await readFile(dest))){console.log("[derby-media] local clip already present");return;}}catch{}
 for(const source of sources){
  const urls=[...source.urls];
  try{const response=await fetch(source.page,{signal:AbortSignal.timeout(7000),headers:{"User-Agent":"Mozilla/5.0"}});
   if(response.ok){const html=(await response.text()).replaceAll("\\/","/").replaceAll("&amp;","&");
    for(const match of html.matchAll(/https:\/\/[^\s"'<>\\]+\.mp4(?:\?[^\s"'<>\\]*)?/g)){
     try{const u=new URL(match[0]);if(u.hostname===source.host&&u.pathname.includes(source.id))urls.unshift(u.href);}catch{}
    }
   }
  }catch{}
  for(const url of [...new Set(urls)].slice(0,4)){
   try{await download(url,source.page);return;}catch(e){console.warn("[derby-media] "+url+": "+e.message);}
  }
 }
 await unlink(dest+".tmp").catch(()=>{});
 console.warn("[derby-media] no verified MP4 obtained; the preview retains its static baseball fallback.");
}
await run();
