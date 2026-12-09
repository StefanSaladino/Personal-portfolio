// R03.10: local-only storyboard, one immutable note and recipient-scoped delivery.
export const DEMO_NOTE=Object.freeze({"message":"Coffee and a walk this weekend?","author":"Demo A","recipient":"Demo B","deliveryMode":"next_login"});

export function syncFrame(progress,compact=false){
 const p=Number.isFinite(progress)?Math.max(0,Math.min(1,progress)):0;
 const edge=compact?685/865:670/850;
 const collab=Math.min(1,p/edge),q=Math.max(0,Math.min(1,(p-edge)/(1-edge)));
 const ramp=(a,b)=>Math.max(0,Math.min(1,(q-a)/(b-a)));
 const smooth=(a,b)=>{const t=ramp(a,b);return t*t*(3-2*t);};
 const compose=smooth(.09,.20)*(1-smooth(.37,.45));
 const sent=smooth(.39,.48),received=smooth(.61,.73);
 const travel=ramp(.44,.63),pulse=smooth(.43,.48)*(1-smooth(.61,.66));
 const startX=compact?29:55,startY=compact?45:47,endX=compact?71:80,endY=compact?55:53;
 const bend=compact?5:7;
 const x=startX+(endX-startX)*travel,y=startY+(endY-startY)*travel-bend*Math.sin(Math.PI*travel);
 const focus=smooth(.05,.19)*(1-smooth(.86,1));
 return {collab,q,compose,sent,received,travel,pulse,x,y,focus,caption:smooth(.08,.22),seen:smooth(.77,.88),senderLight:Math.max(compose,sent*(1-received)),recipientLight:received};
}
