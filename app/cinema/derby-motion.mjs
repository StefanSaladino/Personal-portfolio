// R03.07: preserve the previous bridge, then choreograph a photographic ball.
export function derbyFrame(progress,compact=false){
 const p=Number.isFinite(progress)?Math.max(0,Math.min(1,progress)):0;
 const boundary=compact?275/425:260/410;
 const bridge=Math.min(1,p/boundary);
 const q=Math.max(0,(p-boundary)/(1-boundary));
 const smooth=(a,b)=>{const t=Math.max(0,Math.min(1,(q-a)/(b-a)));return t*t*(3-2*t);};
 const a=smooth(.10,.29),b=smooth(.29,.49),c=smooth(.56,.81),d=smooth(.81,1);
 const startX=compact?50:68,startY=compact?55:51,originX=compact?25:30,contactX=compact?54:61,contactY=compact?59:60,apexX=compact?29:39,apexY=compact?27:24;
 const x=startX+(originX-startX)*a+(contactX-originX)*b+(apexX-contactX)*c+(50-apexX)*d;
 const y=startY+(34-startY)*a+(contactY-34)*b+(apexY-contactY)*c+(50-apexY)*d;
 const scale=1-.63*a+.25*b-.30*c+1.00*d;
 const spin=-18*a+42*b-144*c-50*d;
 const title=1-smooth(.07,.24);
 const bat=smooth(.30,.39)*(1-smooth(.56,.68));
 const angle=54*(1-smooth(.35,.49))-66*smooth(.56,.67);
 const impact=.25*smooth(.475,.49)*(1-smooth(.53,.61));
 const lamps=1-.30*smooth(.56,.83);
 return {bridge,q,x,y,scale,spin,title,bat,angle,impact,lamps,contactX,contactY};
}
