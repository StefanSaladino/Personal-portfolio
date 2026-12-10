// R04.18R — visible, reversible choreography for the approved phones.
export function collabCaseFrame(progress,compact=false){
 const p=Number.isFinite(progress)?Math.max(0,Math.min(1,progress)):0;
 const smooth=(a,b)=>{const t=Math.max(0,Math.min(1,(p-a)/(b-a)));return t*t*(3-2*t);};
 const warm=smooth(.08,.72),cool=smooth(.24,.91),together=smooth(.56,.97);
 return {warm,cool,warmYaw:-(compact?57:67)*(1-warm),coolYaw:(compact?64:74)*(1-cool),warmX:-(compact?12:30)*(1-warm),coolX:(compact?12:30)*(1-cool),warmY:-(compact?20:30)*(1-warm),coolY:(compact?20:30)*(1-cool),warmOpacity:.65+.35*warm,coolOpacity:.65+.35*cool,light:.3+.7*together,settled:warm===1&&cool===1};
}
export function collabFlowProgress(top,height,viewport,inset=72){
 if(![top,height,viewport,inset].every(Number.isFinite)||height<=0||viewport<=inset)return 0;
 const start=viewport-Math.min(height*.72,(viewport-inset)*.65);
 const end=Math.max(inset-height*.25,Math.min(start-40,viewport-height));
 return Math.max(0,Math.min(1,(start-top)/Math.max(40,start-end)));
}
