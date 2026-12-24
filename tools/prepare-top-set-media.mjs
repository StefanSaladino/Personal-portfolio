// Prepare licensed gym photography for static export rather than hotlinking at runtime.
import {mkdir,readFile,writeFile,rename,unlink} from "node:fs/promises";
const dest="public/software-media/top-set/gym.jpg";
const url="https://images.pexels.com/photos/6389516/pexels-photo-6389516.jpeg?auto=compress&cs=tinysrgb&w=1600";
const valid=b=>b.length>12000&&b[0]===255&&b[1]===216&&b[b.length-2]===255&&b[b.length-1]===217;
try{
 let existing;try{existing=await readFile(dest);}catch{}
 if(!existing||!valid(existing)){
  const response=await fetch(url,{signal:AbortSignal.timeout(12000),headers:{"User-Agent":"Mozilla/5.0"}});
  if(!response.ok||!response.body)throw Error("HTTP "+response.status);
  const reader=response.body.getReader(),chunks=[];let length=0;
  try{while(true){const {done,value}=await reader.read();if(done)break;length+=value.length;if(length>4*1024*1024)throw Error("image too large");chunks.push(Buffer.from(value));}}finally{await reader.cancel().catch(()=>{});}
  const bytes=Buffer.concat(chunks);if(!valid(bytes))throw Error("invalid JPEG");
  await mkdir("public/software-media/top-set",{recursive:true});await writeFile(dest+".tmp",bytes);await rename(dest+".tmp",dest);
  console.log("[top-set-media] validated "+length+" bytes");
 }else console.log("[top-set-media] existing local JPEG");
}catch(e){await unlink(dest+".tmp").catch(()=>{});console.warn("[top-set-media] gym photo unavailable; using dark studio fallback: "+e.message);}
