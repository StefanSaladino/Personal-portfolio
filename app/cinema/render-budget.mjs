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
