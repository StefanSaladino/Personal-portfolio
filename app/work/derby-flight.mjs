// Illustrative vacuum projectile, not the Home Run Derby game core.
// Feet, seconds, mph; no drag, spin, wind, ground bounce or actual stadium geometry.
export const WALL_FT=400, WALL_HEIGHT_FT=10, GRAVITY=32.174, RELEASE_FT=3;
export const SPEED_MIN=65,SPEED_MAX=110,ANGLE_MIN=8,ANGLE_MAX=50;
const bounded=(n,min,max,fallback)=>Math.max(min,Math.min(max,Number.isFinite(n)?n:fallback));
export function flightModel(mph,angle){
 const speed=bounded(mph,SPEED_MIN,SPEED_MAX,95)*5280/3600;
 const radians=bounded(angle,ANGLE_MIN,ANGLE_MAX,28)*Math.PI/180;
 const vx=speed*Math.cos(radians),vy=speed*Math.sin(radians);
 const landTime=(vy+Math.sqrt(vy*vy+2*GRAVITY*RELEASE_FT))/GRAVITY;
 const range=vx*landTime,apex=RELEASE_FT+vy*vy/(2*GRAVITY);
 const wallTime=WALL_FT/vx,wallHeight=RELEASE_FT+vy*wallTime-GRAVITY*wallTime*wallTime/2;
 const outcome=wallTime>=landTime?"short":wallHeight>WALL_HEIGHT_FT?"clear":"wall";
 const duration=outcome==="wall"?wallTime:landTime;
 return {vx,vy,range,apex,landTime,wallTime,wallHeight,outcome,duration};
}
export function flightPoint(model,seconds){
 const t=bounded(seconds,0,model.duration,0);
 return {x:model.vx*t,y:Math.max(0,RELEASE_FT+model.vy*t-GRAVITY*t*t/2)};
}
export function flightTrace(model,count=72){
 const n=Math.floor(bounded(count,2,240,72));
 return Array.from({length:n+1},(_,i)=>flightPoint(model,model.duration*i/n));
}
