// R03.06 refinement: preserve the object silhouette during the match cut.
export function bridgeFrame(progress,compact=false){
 const p=Number.isFinite(progress)?Math.max(0,Math.min(1,progress)):0;
 const cut=compact?185/275:170/260;
 const crm=Math.min(1,p/cut),q=Math.max(0,(p-cut)/(1-cut));
 const ramp=(a,b)=>{const t=Math.max(0,Math.min(1,(q-a)/(b-a)));return t*t*(3-2*t);};
 const push=ramp(0,.48),travel=ramp(.10,.64);
 return {crm,cut:q,push,out:ramp(.16,.55),flare:.76*ramp(.10,.41)*(1-ramp(.45,.76)),night:ramp(.29,.67),lamps:ramp(.36,.68),ball:ramp(.62,.91),title:ramp(.73,.96),lightX:(compact?91:94)+((compact?88:84)-(compact?91:94))*travel,lightY:(compact?47:43)+((compact?35:19)-(compact?47:43))*travel,approach:push*(compact?.32:.52)};
}
