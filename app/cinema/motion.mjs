// R03.03: deterministic timeline and camera math.
export function clamp01(v){return Number.isFinite(v)?Math.max(0,Math.min(1,v)):0;}

export function scrollProgress(top,trackHeight,stageHeight,inset=0){
 if(![top,trackHeight,stageHeight,inset].every(Number.isFinite))return 0;
 return clamp01((inset-top)/Math.max(1,trackHeight-stageHeight));
}

export function sampleCamera(frames,progress){
 if(frames.length<2||frames[0].at!==0||frames.at(-1).at!==1)throw Error("Camera track must span 0 to 1");
 frames.forEach((f,i)=>{if(!Number.isFinite(f.at)||(i&&f.at<=frames[i-1].at)||![f.position,f.target].every(v=>Array.isArray(v)&&v.length===3&&v.every(Number.isFinite))||!Number.isFinite(f.fov)||f.fov<=0||f.fov>=180||(f.ease!==undefined&&!["linear","smooth","smoother"].includes(f.ease)))throw Error("Invalid keyframe");});
 const p=clamp01(progress),i=Math.max(1,frames.findIndex(f=>f.at>=p)),a=frames[i-1],b=frames[i];
 let t=clamp01((p-a.at)/(b.at-a.at));
 if(a.ease==="smooth")t=t*t*(3-2*t);
 if(a.ease==="smoother")t=t*t*t*(t*(6*t-15)+10);
 const mix=(x,y)=>x+(y-x)*t;
 return {position:a.position.map((v,j)=>mix(v,b.position[j])),target:a.target.map((v,j)=>mix(v,b.target[j])),fov:mix(a.fov,b.fov)};
}

export function selectScene(rects,height){
 if(!Number.isFinite(height)||height<=0)return -1;
 let best=-1,overlap=0,distance=Infinity;
 rects.forEach((r,i)=>{
  if(!Number.isFinite(r.top)||!Number.isFinite(r.bottom)||r.bottom<=r.top)return;
  const n=Math.max(0,Math.min(height,r.bottom)-Math.max(0,r.top)),d=Math.abs((r.top+r.bottom-height)/2);
  if(n>0&&(n>overlap||(n===overlap&&d<distance))){best=i;overlap=n;distance=d;}
 });
 return best;
}

export function renderSize(width,height,dpr=1,maxDpr=1.75,maxPixels=2500000){
 if(!Number.isFinite(width)||!Number.isFinite(height)||width<=0||height<=0)return null;
 const cap=Number.isFinite(maxDpr)&&maxDpr>0?maxDpr:1.75,budget=Number.isFinite(maxPixels)&&maxPixels>=1?maxPixels:2500000;
 const ratio=Math.min(Number.isFinite(dpr)&&dpr>0?dpr:1,cap,Math.sqrt(budget/(width*height)));
 return {width:Math.max(1,Math.floor(width*ratio)),height:Math.max(1,Math.floor(height*ratio)),cssWidth:width,cssHeight:height,dpr:ratio};
}
