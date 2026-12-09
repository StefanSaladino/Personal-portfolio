export function pitchFrame(progress) {
  const p = Math.min(1, Math.max(0, Number.isFinite(progress) ? progress : 0));
  return {progress:p,x:50 + Math.sin(p*Math.PI)*4,y:38+30*p,scale:.16+.82*p*p,inZone:p>=.68&&p<=.88};
}
export function swingResult(progress) {
  return progress < .68 ? "early" : progress <= .88 ? "hit" : "late";
}
