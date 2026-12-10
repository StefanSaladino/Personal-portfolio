// R04.18R2 — two independently rotating devices converge to a readable face-on hold.
export function collabCaseFrame(progress,compact=false){
 const p=Number.isFinite(progress)?Math.max(0,Math.min(1,progress)):0;
 const smooth=(a,b)=>{const t=Math.max(0,Math.min(1,(p-a)/(b-a)));return t*t*(3-2*t);};
 const warm=smooth(.04,.63),cool=smooth(.15,.76),together=smooth(.34,.86);
 const warmTilt=-3-(compact?3:5)*(1-warm),coolTilt=3+(compact?3:5)*(1-cool);
 return {warm,cool,warmYaw:-(compact?38:49)*(1-warm),coolYaw:(compact?46:56)*(1-cool),warmX:-8*(1-together),coolX:8*(1-together),warmY:-12*(1-together),coolY:12*(1-together),warmTilt,coolTilt,warmOpacity:.85+.15*warm,coolOpacity:.85+.15*cool,light:.4+.6*together,settled:warm===1&&cool===1&&together===1};
}
