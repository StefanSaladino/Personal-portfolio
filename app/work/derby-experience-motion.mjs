// Reversible, bounded camera movement. No physical simulation or media seeking.
const clamp=v=>Number.isFinite(v)?Math.max(0,Math.min(1,v)):0;
const ease=(p,a,b)=>{const t=clamp((p-a)/(b-a));return t*t*(3-2*t);};
export function derbyExperienceFrame(progress,compact=false){
 const p=clamp(progress),arrive=ease(p,0,.22),cross=ease(p,.27,.49),inspect=ease(p,.48,.80),depart=ease(p,.87,1);
 return {
  fieldScale:1+(.20*arrive+.11*cross),
  fieldY:-3*arrive-5*cross,
  fieldOpacity:1-cross,
  titleOpacity:1-ease(p,.10,.30),
  titleY:-32*arrive,
  macroOpacity:cross,
  macroScale:1.14-.14*inspect+.12*depart,
  macroX:(compact?-4:-8)*(1-inspect),
  macroY:compact?4*(1-inspect):-2*(1-inspect),
  detailOpacity:ease(p,.45,.61),
  detailY:24*(1-ease(p,.45,.67)),
  exitShade:depart*.42,
 };
}
// A separate camera move for the interface/architecture entrance.
export function derbyDepthFrame(progress){
 const p=clamp(progress),t=ease(p,0,.63);
 return {scale:.90+.10*t,tilt:-12*(1-t),y:34*(1-t),opacity:.78+.22*t};
}
