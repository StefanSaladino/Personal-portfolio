// R03.08: continuous circular match cut after the locked Derby footage.
export function revealFrame(progress,compact=false){
 const p=Number.isFinite(progress)?Math.max(0,Math.min(1,progress)):0;
 const edge=compact?425/535:410/520;
 const derby=Math.min(1,p/edge),q=Math.max(0,Math.min(1,(p-edge)/(1-edge)));
 const smooth=(a,b)=>{const t=Math.max(0,Math.min(1,(q-a)/(b-a)));return t*t*(3-2*t);};
 return {derby,q,radius:78*smooth(.12,.64),surface:smooth(.08,.26),capture:smooth(.20,.58),copy:smooth(.53,.78),scale:1+.045*(1-smooth(.28,.74)),visible:q>.12,link:q>=.70};
}
