// R04.18 — bounded, reversible camera choreography for the approved phones.
export function collabCaseFrame(progress,compact=false){
 const p=Number.isFinite(progress)?Math.max(0,Math.min(1,progress)):0;
 const smooth=(a,b)=>{const t=Math.max(0,Math.min(1,(p-a)/(b-a)));return t*t*(3-2*t);};
 const warm=smooth(.04,.64),cool=smooth(.18,.79),together=smooth(.56,.94);
 return {warm,cool,warmYaw:-(compact?30:55)*(1-warm),coolYaw:(compact?34:62)*(1-cool),warmX:-(compact?6:24)*(1-warm),coolX:(compact?6:24)*(1-cool),warmY:-(compact?8:18)*(1-warm),coolY:(compact?8:18)*(1-cool),warmOpacity:.65+.35*warm,coolOpacity:.65+.35*cool,light:.3+.7*together,settled:warm===1&&cool===1};
}
