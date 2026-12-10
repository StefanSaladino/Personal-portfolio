// R04.11 corrected: a small reversible timeline, no media seeking.
export function derbyOpeningPhase(progress){
 const p=Number.isFinite(progress)?Math.max(0,Math.min(1,progress)):0;
 return p<.20?"stadium":p<.74?"film":"game";
}
