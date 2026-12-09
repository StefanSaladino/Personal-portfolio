// R03.07 film: preserve the approved bridge; use distinct real-footage and macro shots.
export function derbyFrame(progress,compact=false){
 const p=Number.isFinite(progress)?Math.max(0,Math.min(1,progress)):0;
 const boundary=compact?275/425:260/410;
 const bridge=Math.min(1,p/boundary),q=Math.max(0,(p-boundary)/(1-boundary));
 const clamp=v=>Math.max(0,Math.min(1,v));
 const ramp=(a,b)=>clamp((q-a)/(b-a));
 const smooth=(a,b)=>{const t=ramp(a,b);return t*t*(3-2*t);};
 const film=smooth(.13,.25)*(1-smooth(.80,.92));
 const macro=smooth(.82,.96),arrival=1-smooth(.13,.25);
 return {bridge,q,arrival,film,filmTime:ramp(.19,.87),macro,macroScale:1+.32*smooth(.86,1),title:1-smooth(.13,.27)};
}

export function filmSeek(fraction,duration){
 if(!Number.isFinite(duration)||duration<=0)return null;
 const t=Number.isFinite(fraction)?Math.max(0,Math.min(1,fraction)):0;
 return t*Math.max(0,duration-.07);
}

export function filmWeights(frame,ready){
 // Never remove the original visual until real video has decoded.
 const film=ready?frame.film:0;
 return {film,arrival:ready?frame.arrival:1-frame.macro,macro:frame.macro};
}
