// Produce a display-size monolith once at build time, never on the client.
// Preserve the original photographic composition and exact SVG crop coordinates.
// If the approved full-resolution master is later committed, prefer it to the 800px preview.
import {readFile,writeFile,rename,unlink} from "node:fs/promises";
const base="public/software-media/crm/";
const preview=base+"monolith.webp";
const master=base+"monolith-master.webp";
const output=base+"monolith-display.webp";
const temp=output+".tmp";
let source=preview;
try { await readFile(master); source=master; } catch {}
const bytes=await readFile(source);
try {
 const {default:sharp}=await import("sharp");
 const metadata=await sharp(bytes).metadata();
 if(!metadata.width||!metadata.height)throw Error("invalid source");
 const display=await sharp(bytes).resize({width:2400,height:1350,fit:"fill",kernel:"lanczos3"}).sharpen({sigma:.8,m1:.35,m2:1.15}).webp({quality:92,effort:5}).toBuffer();
 if(display.length>600*1024)throw Error("display asset exceeds budget");
 await writeFile(temp,display);
 await rename(temp,output);
 console.log("[crm-display] "+metadata.width+"x"+metadata.height+" -> 2400x1350; "+display.length+" bytes; "+(source===master?"approved master":"upscaled preview"));
} catch(error) {
 await unlink(temp).catch(()=>{});
 await writeFile(output,bytes);
 console.warn("[crm-display] enhancement unavailable; original retained: "+error.message);
}
