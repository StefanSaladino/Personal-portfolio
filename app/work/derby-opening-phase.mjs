// R04.11 corrected: a small reversible timeline, no media seeking.
export function derbyOpeningPhase(progress){
 const p=Number.isFinite(progress)?Math.max(0,Math.min(1,progress)):0;
 return p<.20?"stadium":p<.74?"film":"game";
}

const clamp=p=>Number.isFinite(p)?Math.max(0,Math.min(1,p)):0;
const ramp=(p,a,b)=>{const t=clamp((p-a)/(b-a));return t*t*(3-2*t);};
// Paint-only camera values; media time never depends on this timeline.
export function derbyCamera(progress){
 const p=clamp(progress),arrival=ramp(p,0,.20),exit=ramp(p,.10,.20),game=ramp(p,.74,1);
 return {stadiumScale:1+.09*arrival,titleOpacity:1-.64*exit,titleShift:-26*exit,gameScale:.94+.06*game,gameShift:22*(1-game)};
}
