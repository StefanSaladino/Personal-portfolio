// R03.12: editorial demonstration based on existing captured set; no production data.
export const EXAMPLE_SET=Object.freeze({"exercise":"Barbell Bench Press","weightKg":100,"reps":8});
export function progressFrame(progress,compact=false){
 const p=Number.isFinite(progress)?Math.max(0,Math.min(1,progress)):0;
 const edge=compact?1025/1325:1010/1310;
 const top=Math.min(1,p/edge),q=Math.max(0,Math.min(1,(p-edge)/(1-edge)));
 const ramp=(a,b)=>Math.max(0,Math.min(1,(q-a)/(b-a)));
 const smooth=(a,b)=>{const t=ramp(a,b);return t*t*(3-2*t);};
 const film=smooth(.04,.13)*(1-smooth(.34,.43));
 const detail=smooth(.40,.49),history=smooth(.53,.65),metric=smooth(.67,.79),competition=smooth(.82,.92);
 return {top,q,film,filmTime:ramp(.10,.36),detail,history,metric,competition,copy:smooth(.43,.54),link:q>=.94,phoneScale:1+.20*detail-.20*history,phoneDim:1-.16*history};
}
export function setMetrics(set){return {volume:set.weightKg*set.reps,e1rm:set.reps>=1&&set.reps<=12?set.weightKg*(1+set.reps/30):null};}
