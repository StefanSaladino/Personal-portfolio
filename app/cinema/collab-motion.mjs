// R03.09: extend the approved Derby timeline into the dual-device studio.
export function collabFrame(progress,compact=false){
 const p=Number.isFinite(progress)?Math.max(0,Math.min(1,progress)):0;
 const edge=compact?535/685:520/670;
 const reveal=Math.min(1,p/edge),q=Math.max(0,Math.min(1,(p-edge)/(1-edge)));
 const smooth=(a,b)=>{const t=Math.max(0,Math.min(1,(q-a)/(b-a)));return t*t*(3-2*t);};
 const left=smooth(.22,.67),right=smooth(.31,.77),copy=smooth(.66,.90);
 return {reveal,q,departure:smooth(.04,.35),world:smooth(.13,.38),left,right,leftYaw:-85+73*left,rightYaw:85-73*right,leftX:-9*(1-left),rightX:9*(1-right),leftLight:smooth(.18,.34),rightLight:smooth(.25,.43),copy,visible:q>.13,link:q>=.90};
}
