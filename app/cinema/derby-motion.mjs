// R03.07 refinement: short tangent contact, immediate launch and separate camera catch-up.
export function derbyFrame(progress,compact=false){
 const p=Number.isFinite(progress)?Math.max(0,Math.min(1,progress)):0;
 const boundary=compact?275/425:260/410;
 const bridge=Math.min(1,p/boundary),q=Math.max(0,(p-boundary)/(1-boundary));
 const clamp=v=>Math.max(0,Math.min(1,v));
 const ramp=(a,b)=>clamp((q-a)/(b-a));
 const ease=t=>t*t*(3-2*t);
 const smooth=(a,b)=>ease(ramp(a,b));
 const sx=compact?50:68,sy=compact?55:51,cx=compact?58:64,cy=compact?59:58;
 const hit=.43,apex=.76;
 // One uninterrupted pitch. Camera backs away while the ball advances to contact.
 const pitch=ramp(.09,hit),pitchMove=pitch*pitch;
 const f=ramp(hit,apex),follow=smooth(apex,1);
 // Fast initial exit, then an upward arc. Subsequent motion is a camera catch-up.
 const launch=1-Math.pow(1-f,2.25),ax=compact?27:35,ay=compact?29:25;
 const x=sx+(cx-sx)*pitchMove+(ax-cx)*launch+(50-ax)*follow;
 const y=sy+(cy-sy)*pitchMove+(ay-cy)*launch+(50-ay)*follow-8*Math.sin(Math.PI*f);
 const scale=1-.46*ease(pitch)-.32*launch+.70*follow;
 const spin=3*pitch-18*launch+8*follow;
 const swing=smooth(.30,.43),finish=smooth(.43,.58);
 const bat=smooth(.29,.37)*(1-smooth(.45,.60));
 const angle=-66*(1-swing)+76*finish;
 const impact=.15*smooth(.418,.43)*(1-smooth(.43,.475));
 const atmosphere=smooth(.03,.19),mask=smooth(.07,.29);
 return {bridge,q,x,y,scale,spin,title:1-smooth(.07,.22),bat,angle,impact,lamps:1-.18*launch,contactX:cx,contactY:cy,atmosphere,mask,blur:.85*smooth(.43,.46)*(1-smooth(.51,.66)),camera:follow};
}

export function swingGeometry(frame,width,height,imageWidth){
 // Actual photo occupies about 42% of its image width, with a slight vertical offset.
 // Contact is against the right tangent, not the ball center. Fixed pivot for entire swing.
 const w=Math.max(1,width),h=Math.max(1,height),iw=Math.max(1,imageWidth);
 const r=iw*.215*.54,centerX=w*frame.contactX/100,centerY=h*frame.contactY/100-iw*(638/960)*.04*.54;
 const length=Math.min(w*.46,540),tipX=centerX+r+Math.max(2,w*.006),tipY=centerY;
 const pivotX=tipX+length;
 return {pivotX,pivotY:tipY,length,tipX,tipY,radius:r,centerX,centerY};
}
