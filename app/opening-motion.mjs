// P05/06: one reversible sequence, shared by DOM and the optional GPU camera.
const clamp=v=>Math.max(0,Math.min(1,v));
const ease=v=>{v=clamp(v);return v*v*(3-2*v)};
const phase=(p,a,b)=>ease((p-a)/(b-a));
export const TRACK=[0,.12,.28,.42,.63,.80,1];
export function openingFrame(progress,mobile=false){
 const p=clamp(progress),arrive=phase(p,0,.23),show=phase(p,.10,.28),peel=phase(p,.34,.66),travel=phase(p,.46,.81),finish=phase(p,.82,1);
 const aperture=phase(p,.05,.29)*(1-phase(p,.36,.64));
 return {
  intro:1-phase(p,.035,.19),introLift:phase(p,.035,.19),
  aperture,zoom:1+.045*arrive+.46*travel,
  project:show*(1-phase(p,.52,.73)),peel,
  titleZ:peel*(mobile?460:820),detailZ:peel*(mobile?170:390),
  titleX:peel*(mobile?-10:-24),detailY:peel*38,
  light:phase(p,.18,.45)*(1-phase(p,.66,.89)),
  shade:1-.63*show+.42*travel,finish,
  fov:42-10*arrive+14*travel,
  yaw:Math.sin(peel*Math.PI)*(mobile?2:5),
  credit:1-finish,progress:p
 };
}
