// Between the lines: photographic camera targets, not a 3D reconstruction.
// Coordinates are normalized framing targets in the Rogers Centre roof-open interior photograph.
const stops=[
 {x:.53,y:.86,z:1.05,screen:.50,aerial:1},
 {x:.75,y:.83,z:1.65,screen:.27,aerial:0},
 {x:.53,y:.77,z:1.48,screen:.73,aerial:0},
 {x:.29,y:.82,z:1.62,screen:.27,aerial:0},
 {x:.53,y:.91,z:1.24,screen:.72,aerial:0}
];
const clamp=(n,min=0,max=1)=>Number.isFinite(n)?Math.max(min,Math.min(max,n)):min;
export function diamondPose(position,compact=false){
 const p=clamp(position,0,4),i=Math.min(3,Math.floor(p)),u=p-i,t=u*u*(3-2*u);
 const a=stops[i],b=stops[i+1],mix=k=>a[k]+(b[k]-a[k])*t;
 return {x:mix("x"),y:mix("y"),zoom:mix("z"),screenX:compact?.5:mix("screen"),screenY:compact?.34:.52,aerial:mix("aerial"),active:Math.floor(p+1e-9)};
}
export function coverFrame(width,height,pose){
 const w=Math.max(1,width),h=Math.max(1,height);
 const ratio=Math.max(w/3840,h/2161)*pose.zoom,iw=3840*ratio,ih=2161*ratio;
 return {width:iw,height:ih,left:clamp(w*pose.screenX-iw*pose.x,w-iw,0),top:clamp(h*pose.screenY-ih*pose.y,h-ih,0)};
}
export function diamondProgress(tops,inset=72){
 if(tops.length!==5||tops.some(t=>!Number.isFinite(t)))return 0;
 const focus=inset;
 for(let i=0;i<4;i++){if(tops[i+1]>focus)return i+clamp((focus-tops[i])/Math.max(1,tops[i+1]-tops[i]));}
 return 4;
}

// Navigation changes at the real chapter boundary, independent of camera animation.
export function diamondChapter(tops,inset=72){
 if(tops.length!==5||tops.some(t=>!Number.isFinite(t)))return 0;
 let index=0;for(let i=1;i<tops.length;i++)if(tops[i]<=inset)index=i;
 return index;
}

// Hold the current photograph during reading; travel only as the next base approaches.
export function diamondTravel(tops,inset=72,viewport=720){
 if(tops.length!==5||tops.some(t=>!Number.isFinite(t)))return 0;
 const i=diamondChapter(tops,inset);
 if(i>=4)return 4;
 const span=Math.max(1,tops[i+1]-tops[i]);
 const window=Math.min(span,Math.max(140,(Number.isFinite(viewport)?viewport:720)*.82));
 return i+clamp(1-(tops[i+1]-inset)/window);
}
export function diamondHandoff(progress){
 const p=clamp(progress),r=(a,b)=>{const t=clamp((p-a)/(b-a));return t*t*(3-2*t);};
 return {field:1-r(0,.64),paper:r(.08,.68),left:r(.16,.86),right:r(.29,.96),copy:r(.28,.9)};
}
