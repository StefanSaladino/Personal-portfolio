// A single reversible camera track. No timers, scroll interception or independent animation clocks.
// Camera values are viewport-relative; depth offsets use the exhibit's own local coordinate space.
const clamp=(x)=>Math.max(0,Math.min(1,x));
const smooth=(x)=>{x=clamp(x);return x*x*(3-2*x)};
const mix=(a,b,t)=>a+(b-a)*t;
export const TRACK=[
 // p, screen width ratio, horizontal position (vw), vertical position (vh), yaw, pitch, separation, ambient opacity
 [0,1.24,0,0,0,0,0,0],
 [.12,1.04,3,-1,-2,0,0,.10],
 [.36,.63,19,-3,-14,5,0,.76],
 [.62,.59,18,-1,-23,9,1,1],
 [.79,.62,17,0,-12,3,.58,1],
 [1,.73,0,-3,0,0,0,1],
];
export function openingFrame(progress,mobile=false){
 const p=clamp(progress);let i=0;while(i<TRACK.length-2&&p>TRACK[i+1][0])i++;
 const a=TRACK[i],b=TRACK[i+1],q=smooth((p-a[0])/(b[0]-a[0])),v=a.map((x,j)=>mix(x,b[j],q));
 const [_,scale,x,y,yaw,pitch,split,ambient]=v;
 return {scale:mobile?mix(1.52,.84,smooth(p/.38))+.10*smooth((p-.8)/.2):scale,
  x:mobile?0:x,y:mobile?mix(-6,-15,smooth(p/.36)):y,yaw:mobile?yaw*.45:yaw,pitch:mobile?pitch*.65:pitch,split,ambient,
  shade:1-smooth((p-.14)/.35),copy:1-smooth((p-.78)/.22),exit:smooth((p-.8)/.2)};
}
