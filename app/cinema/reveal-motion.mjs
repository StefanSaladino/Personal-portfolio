// One continuous ball-to-interface aperture; the real capture is visible as soon as the opening expands.
export function revealFrame(progress,compact=false){
 const p=Number.isFinite(progress)?Math.max(0,Math.min(1,progress)):0;
 const edge=compact?425/535:410/520;
 const derby=Math.min(1,p/edge),q=Math.max(0,Math.min(1,(p-edge)/(1-edge)));
 const smooth=(a,b)=>{const t=Math.max(0,Math.min(1,(q-a)/(b-a)));return t*t*(3-2*t);};
 return {derby,q,radius:78*smooth(0,.64),surface:q>0?1:0,capture:q>0?1:0,copy:smooth(.18,.68),scale:1+.045*(1-smooth(0,.64)),visible:q>0,link:q>=.70};
}
