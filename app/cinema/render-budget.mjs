export function createStyleCache(style){
 const values=new Map();
 return {set(key,value){const next=String(value);if(values.get(key)===next)return false;style.setProperty(key,next);values.set(key,next);return true;},clear(){for(const key of values.keys())style.removeProperty(key);values.clear();}};
}

export function visibleLayers({out,blend,night,flare,productRadius,productSurface,departure,world,film,arrival,macro,gym,training,topDeparture}){
 const covered=world===1||(productRadius>=72&&productSurface===1&&departure===0);
 return {crm:out<1,assembled:out<1&&blend<1,exploded:out<1&&blend>0,derby:night>0&&!covered,flare:flare>0,film:film>0&&!covered,arrival:arrival>0&&!covered,macro:macro>0&&!covered,gym:gym>0,training:training>0,warm:topDeparture<1};
}

export function shouldSeek(q,begin,end,video,target){
 return q>=begin&&q<=end&&target!==null&&video.readyState>=1&&!video.seeking&&Math.abs(video.currentTime-target)>.045;
}

export function scopeFor(key){
 if(/^--(?:top-|sync-|collab-|progress-|training-film$)/.test(key))return "collab";
 if(/^--(?:product-|derby-departure$)/.test(key))return "product";
 if(/^--(?:night$|lamps$|ball$|ball-|derby-title$|arrival$|film-opacity$|macro-|flight-title$)/.test(key))return "derby";
 return "stage";
}

export function createSeekGate(clock=()=>performance.now(),schedule=(f,ms)=>setTimeout(f,ms),cancel=id=>clearTimeout(id),interval=34){
 let last=-Infinity,timer=null;
 const clear=()=>{if(timer!==null){cancel(timer);timer=null;}};
 return {allow(invalidate){const remaining=interval-(clock()-last);if(remaining<=0){clear();last=clock();return true;}if(timer===null)timer=schedule(()=>{timer=null;invalidate();},remaining);return false;},reset(){clear();last=-Infinity;}};
}

export function createPaintCache(elements){
 const states=new Map();
 return {set(key,on){const el=elements[key];if(!el||states.get(key)===on)return false;states.set(key,on);if(on)el.removeAttribute("data-paint-off");else el.setAttribute("data-paint-off","");return true;},clear(){for(const key of states.keys())elements[key]?.removeAttribute("data-paint-off");states.clear();}};
}
