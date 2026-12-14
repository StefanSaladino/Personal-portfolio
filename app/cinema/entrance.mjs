// One-shot, viewport-triggered enhancement. Final static composition is the baseline.
export function mountEntrance(element,env=window){
 if(!element||typeof env.IntersectionObserver!=="function"||typeof env.matchMedia!=="function")return ()=>{};
 const policy=env.matchMedia("(prefers-reduced-motion: no-preference) and (min-width: 761px) and (min-height: 551px) and (min-aspect-ratio: 4/5)");
 let observer=null,played=false,alive=true;
 const stop=()=>{observer?.disconnect();observer=null;};
 const sync=()=>{
  stop();
  if(!alive)return;
  if(!policy.matches){element.removeAttribute("data-entrance-played");return;}
  if(played)return;
  observer=new env.IntersectionObserver(entries=>{
   if(!alive||played||!policy.matches||!entries.some(entry=>entry.isIntersecting))return;
   played=true;element.setAttribute("data-entrance-played","true");stop();
  },{rootMargin:"0px 0px -12% 0px",threshold:0});
  observer.observe(element);
 };
 policy.addEventListener("change",sync);sync();
 return ()=>{alive=false;stop();policy.removeEventListener("change",sync);element.removeAttribute("data-entrance-played");};
}
