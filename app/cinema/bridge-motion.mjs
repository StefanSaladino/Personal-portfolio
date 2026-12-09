// R03.06: extend, rather than compress, the approved CRM shot.
export function bridgeFrame(progress,compact=false){
 const p=Number.isFinite(progress)?Math.max(0,Math.min(1,progress)):0;
 const cut=compact?185/275:170/260;
 const crm=Math.min(1,p/cut),q=Math.max(0,(p-cut)/(1-cut));
 const ramp=(a,b)=>{const t=Math.max(0,Math.min(1,(q-a)/(b-a)));return t*t*(3-2*t);};
 return {crm,cut:q,push:ramp(0,.49),out:ramp(.28,.60),flare:ramp(.08,.43)*(1-ramp(.47,.77)),night:ramp(.37,.77),lamps:ramp(.38,.68),ball:ramp(.62,.91),title:ramp(.73,.96),lightX:(compact?91:94)+(50-(compact?91:94))*ramp(0,.49)};
}
