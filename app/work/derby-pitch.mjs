// An exhibition timing challenge, NOT the Home Run Derby game engine.
export const CONTACT_WINDOW_MS=80;
const windups=[620,910,480,760];
export function pitchPlan(attempt){
 const index=Math.max(0,Math.floor(Number.isFinite(attempt)?attempt:0))%windups.length;
 const release=windups[index],contact=release+820,total=contact+240;
 return {release,contact,total};
}
export function swingResult(elapsed,contact){
 const delta=Math.round(elapsed-contact);
 return {delta,kind:Math.abs(delta)<=CONTACT_WINDOW_MS?"contact":delta<0?"early":"late"};
}
export function meterPosition(delta){return Math.max(0,Math.min(100,50+delta/10));}
