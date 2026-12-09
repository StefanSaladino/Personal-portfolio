// R03.05: reversible image-layer timeline.
export function crmFrame(progress){
 const p=Number.isFinite(progress)?Math.max(0,Math.min(1,progress)):0;
 const ramp=(a,b)=>{const t=Math.max(0,Math.min(1,(p-a)/(b-a)));return t*t*(3-2*t);};
 const separation=ramp(.19,.48)*(1-ramp(.68,.88));
 const blend=ramp(.12,.19)*(1-ramp(.88,.95));
 return {separation,blend,zoom:1+.055*ramp(0,.12)-.055*ramp(.19,.48)+.055*ramp(.9,1),detail:ramp(.37,.48)*(1-ramp(.68,.81)),exit:ramp(.94,1)};
}
