// An independent, one-shot scene cue. The final frame is the default.
// Loading, fast scrolling, keyboard focus and reduced motion never trap the visitor.
export function mountClosingCue(node,env=window){
 if(!node||typeof env.IntersectionObserver!=="function"||typeof env.matchMedia!=="function")return ()=>{};
 const policy=env.matchMedia("(prefers-reduced-motion: no-preference) and (min-height: 551px)");
 let seen=false,done=false;
 const shots=Array.from(node.querySelectorAll("[data-closing-shot], [data-closing-portrait]"));
 const settle=()=>{done=true;node.dataset.cue="settled";observer.disconnect();};
 const attempt=()=>{
  if(done||!seen||!policy.matches)return;
  if(node.dataset.portraitUnavailable==="true"||node.contains(env.document.activeElement)){settle();return;}
  if(shots.some(img=>img.complete&&!img.naturalWidth)){settle();return;}
  if(shots.some(img=>!img.complete))return;
  done=true;node.dataset.cue="playing";observer.disconnect();
 };
 const observer=new env.IntersectionObserver(entries=>{
  const entry=entries.find(e=>e.target===node);
  if(!entry)return;
  seen=entry.isIntersecting&&entry.intersectionRatio>=.16;
  attempt();
 },{threshold:[0,.16]});
 const onPolicy=()=>{if(!policy.matches)settle();};
 const onFocus=()=>settle();
 node.addEventListener("load",attempt,true);
 node.addEventListener("error",attempt,true);
 node.addEventListener("focusin",onFocus);
 policy.addEventListener("change",onPolicy);
 if(policy.matches)observer.observe(node);else settle();
 return ()=>{
  done=true;observer.disconnect();
  node.removeEventListener("load",attempt,true);
  node.removeEventListener("error",attempt,true);
  node.removeEventListener("focusin",onFocus);
  policy.removeEventListener("change",onPolicy);
  delete node.dataset.cue;
 };
}
