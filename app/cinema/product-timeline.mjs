// R05.06A: retain every product scene's original local coordinates while removing
// 95svh of Derby footage and 100svh of Top Set's footage-only runway.
const clamp=v=>Math.max(0,Math.min(1,Number.isFinite(v)?v:0));
export function productTimeline(progress,compact=false){
 const offset=compact?15:0;
 const old=[0,260+offset,410+offset,1010+offset,1130+offset,1310+offset];
 const next=[0,260+offset,315+offset,915+offset,935+offset,1115+offset];
 const p=clamp(progress)*next.at(-1);
 for(let i=1;i<next.length;i++)if(p<=next[i]){
  const local=(p-next[i-1])/(next[i]-next[i-1]);
  return (old[i-1]+local*(old[i]-old[i-1]))/old.at(-1);
 }
 return 1;
}
export function stillDerby(q){
 const x=clamp((q-.08)/.84),advance=x*x*(3-2*x);
 const t=clamp((q-.35)/.65),title=1-t*t*(3-2*t);
 // The ball stays fully opaque until the actual interface covers it.
 return {advance,title,scale:1+.32*advance};
}
