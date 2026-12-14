// R03.03: demand-driven software scene coordinator.
import {scrollProgress,selectScene,renderSize} from './motion.mjs';

export function mountCinema(scenes,env=window){
 const doc=env.document,reduced=env.matchMedia("(prefers-reduced-motion: reduce)"),compact=env.matchMedia("(max-width: 760px), (max-aspect-ratio: 4/5), (max-height: 550px)");
 let alive=true,frame=null,active=-1,generation=0,adapter=null,abort=null,preloadAbort=null,failed=false,lost=false;
 let observed=false;
 const near=new Set();
 const disposed=new WeakSet();
 const dispose=value=>{if(value&&typeof value==="object"&&!disposed.has(value)){disposed.add(value);try{value.dispose();}catch{}}};
 const readyState=new Map();
 const ready=(i,on)=>{if(i>=0&&readyState.get(i)!==on){readyState.set(i,on);const el=scenes[i].stage;if(on)el.setAttribute("data-cinema-ready","true");else el.removeAttribute("data-cinema-ready");}};
 const release=()=>{generation++;ready(active,false);abort?.abort();preloadAbort?.abort();abort=null;preloadAbort=null;dispose(adapter);adapter=null;active=-1;failed=false;lost=false;};
 const enabled=()=>alive&&!doc.hidden&&!reduced.matches;
 const cancel=()=>{if(frame!==null){env.cancelAnimationFrame(frame);frame=null;}};
 const request=(force=false)=>{if(enabled()&&frame===null&&(force===true||!observed||near.size>0||active>=0))frame=env.requestAnimationFrame(tick);};
 const report=(i,error)=>{try{scenes[i]?.onError?.(error);}catch{}};
 const fail=error=>{failed=true;ready(active,false);abort?.abort();dispose(adapter);adapter=null;report(active,error);};
 const activate=i=>{
  release();if(i<0)return;active=i;
  const version=generation;abort=new env.AbortController();const signal=abort.signal;
  Promise.resolve().then(()=>signal.aborted?null:scenes[i].create({signal,invalidate:request})).then(value=>{
   if(!alive||generation!==version||signal.aborted){dispose(value);return;}
   if(!value||typeof value.render!=="function"||typeof value.dispose!=="function"){dispose(value);throw Error("Invalid cinema adapter");}
   adapter=value;request();
  }).catch(error=>{if(alive&&generation===version&&!signal.aborted)fail(error);});
  const next=scenes[i+1];
  if(next?.preload){preloadAbort=new env.AbortController();const s=preloadAbort.signal;Promise.resolve().then(()=>s.aborted?undefined:next.preload({signal:s})).catch(error=>{if(!s.aborted)report(i+1,error);});}
 };
 function tick(){
  frame=null;if(!enabled()){release();return;}
  const rects=scenes.map(s=>s.track.getBoundingClientRect()),i=selectScene(rects,env.innerHeight);
  if(i!==active)activate(i);
  if(i<0||!adapter||failed||lost)return;
  const scene=scenes[i],rect=rects[i],stage=scene.stage.getBoundingClientRect(),size=renderSize(stage.width,stage.height,env.devicePixelRatio);
  if(!size){ready(i,false);return;}
  const layout=compact.matches?"compact":"wide";
  try{const inset=scene.inset?.(layout)??0;adapter.render({progress:scrollProgress(rect.top,rect.height,stage.height,inset),layout,size});ready(i,!lost);}catch(error){fail(error);}
 }
 const policy=()=>{if(!enabled()){cancel();release();}else request();};
 const handlers=scenes.map((s,i)=>{
  const onLost=e=>{if(i===active){e.preventDefault();lost=true;ready(i,false);cancel();}};
  const onRestored=()=>{if(i===active&&lost){release();request();}};
  s.stage.addEventListener("webglcontextlost",onLost,true);s.stage.addEventListener("webglcontextrestored",onRestored,true);ready(i,false);
  return()=>{s.stage.removeEventListener("webglcontextlost",onLost,true);s.stage.removeEventListener("webglcontextrestored",onRestored,true);};
 });
 const visibility=typeof env.IntersectionObserver==="function"?new env.IntersectionObserver(entries=>{
  observed=true;
  for(const entry of entries){if(entry.isIntersecting)near.add(entry.target);else near.delete(entry.target);}
  request(true);
 },{rootMargin:"120px 0px",threshold:0}):null;
 scenes.forEach(s=>visibility?.observe(s.track));
 const resize=typeof env.ResizeObserver==="function"?new env.ResizeObserver(()=>request(true)):null;
 scenes.forEach(s=>{resize?.observe(s.track);resize?.observe(s.stage);});
 env.addEventListener("scroll",request,{passive:true});env.addEventListener("resize",request,{passive:true});doc.addEventListener("visibilitychange",policy);
 reduced.addEventListener("change",policy);compact.addEventListener("change",request);policy();
 return()=>{if(!alive)return;alive=false;cancel();release();resize?.disconnect();visibility?.disconnect();near.clear();env.removeEventListener("scroll",request);env.removeEventListener("resize",request);doc.removeEventListener("visibilitychange",policy);reduced.removeEventListener("change",policy);compact.removeEventListener("change",request);handlers.forEach(fn=>fn());};
}
