// Make the two scroll-scrubbed clips cheaper to seek; never replace the originals on failure.
import {spawnSync} from "node:child_process";
import {stat,rename,unlink} from "node:fs/promises";
const videos=["public/software-media/derby/swing.mp4","public/software-media/top-set/bench.mp4"];
const ff=spawnSync("ffmpeg",["-version"],{stdio:"ignore",timeout:5000});
if(ff.status!==0){console.warn("[scrub-media] ffmpeg unavailable; retaining downloaded originals");}
else for(const input of videos){
 const output=input+".scrub.mp4";
 try{
  const before=await stat(input);if(!before.size)continue;
  const result=spawnSync("ffmpeg",["-hide_banner","-loglevel","error","-y","-i",input,"-an","-vf","scale=w='min(1280,iw)':h='min(720,ih)':force_original_aspect_ratio=decrease:force_divisible_by=2,fps=30","-c:v","libx264","-preset","fast","-crf","21","-g","6","-keyint_min","6","-sc_threshold","0","-pix_fmt","yuv420p","-movflags","+faststart",output],{stdio:"inherit",timeout:90000});
  if(result.status!==0)throw Error("transcode failed");
  const after=await stat(output);if(after.size<10000||after.size>25*1024*1024)throw Error("invalid output size");
  await rename(output,input);console.log("[scrub-media] "+input+" "+before.size+" -> "+after.size+" bytes; short GOP");
 }catch(error){await unlink(output).catch(()=>{});console.warn("[scrub-media] "+input+": "+error.message+"; original retained");}
}
