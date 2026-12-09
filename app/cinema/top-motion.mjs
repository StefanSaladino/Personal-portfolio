// R03.11: reuse the receiving device after the approved note delivery.
export function topFrame(progress,compact=false){
 const p=Number.isFinite(progress)?Math.max(0,Math.min(1,progress)):0;
 const edge=compact?865/1025:850/1010;
 const sync=Math.min(1,p/edge),q=Math.max(0,Math.min(1,(p-edge)/(1-edge)));
 const smooth=(a,b)=>{const t=Math.max(0,Math.min(1,(q-a)/(b-a)));return t*t*(3-2*t);};
 const travel=smooth(.12,.75),turn=smooth(.14,.42),returnTurn=smooth(.48,.76);
 return {sync,q,departure:smooth(.06,.31),gym:smooth(.16,.60),travel,yaw:12+76*turn-96*returnTurn,screen:smooth(.40,.47),copy:smooth(.70,.92),link:q>=.94,scale:1+(compact?.24:.16)*travel,dx:(compact?-21:-10)*travel,dy:(compact?-2:-3)*travel,tilt:5-8*travel};
}
