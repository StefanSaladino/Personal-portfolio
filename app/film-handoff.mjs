// Film handoff: use a time-based, bounded camera response rather than wheel/touch event cadence.
// The destination follows actual document scroll; only the camera's choreography is eased.
const clamp=v=>Math.min(1,Math.max(0,Number.isFinite(v)?v:0));
const smooth=v=>{const t=clamp(v);return t*t*(3-2*t);};
export function settleFilm(previous,target,elapsed){
 const p=clamp(previous),goal=clamp(target),dt=Math.max(0,Math.min(50,Number.isFinite(elapsed)?elapsed:0));
 const difference=goal-p;
 if(Math.abs(difference)<.001)return goal;
 const next=p+difference*(1-Math.exp(-dt/85));
 // Large flicks should not leave the camera many screens behind.
 const limit=.16;
 const bounded=difference>0?Math.max(next,goal-limit):Math.min(next,goal+limit);
 return Math.abs(goal-bounded)<.001?goal:clamp(bounded);
}
export function filmPose(progress,scroll,geometry){
 const p=clamp(progress),actual=clamp(scroll),{sourceX,sourceY,sourceSize,goalX,goalY,goalSize,run}=geometry;
 const enter=smooth((p-.04)/.77),unroll=smooth(p/.74);
 const scale=1+(goalSize/Math.max(1,sourceSize)-1)*enter;
 const tx=(goalX-sourceX)*enter;
 // The gallery moves with native scrolling even while the camera catches up.
 const ty=(goalY-sourceY+(1-actual)*run*smooth((p-.31)/.39))*enter-(1-enter)*actual*run*.21;
 const crop=smooth((p-.32)/.4);
 const gallery=smooth((p-.70)/.20);
 return {tx,ty,scale,crop,unroll,intro:1-smooth((p-.045)/.33),gallery:actual>=1?1:gallery,opacity:1-smooth((p-.86)/.11)};
}
export function filmRaster(width,dpr,compact=false){
 return Math.round(Math.min(compact?1100:1600,Math.max(640,width*Math.min(compact?1.5:1.75,Math.max(1,dpr))*1.10)));
}
