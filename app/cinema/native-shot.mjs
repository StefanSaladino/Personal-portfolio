// Native video clock; only enter/leave the shot on scroll.
export function createNativeShot(video,invalidate){
 let active=false,ready=false,version=0,disposed=false;
 const fail=()=>{if(active&&ready){ready=false;invalidate();}};
 video.addEventListener("error",fail);
 const stop=()=>{if(!active&&!ready)return;version++;active=false;ready=false;video.pause();};
 return {
  setActive(next){
   if(disposed||next===active)return;
   if(!next){stop();return;}
   active=true;ready=false;
   const token=++version;
   // One restart per entry, never seek in response to scroll progress.
   try{
    if(video.readyState>=1&&video.currentTime>.05)video.currentTime=0;
    video.muted=true;video.loop=false;video.playbackRate=1;
    Promise.resolve(video.play()).then(()=>{
     if(disposed||token!==version||!active)return;
     ready=!video.error;invalidate();
    },()=>{
     if(disposed||token!==version||!active)return;
     ready=false;invalidate();
    });
   }catch{ready=false;invalidate();}
  },
  ready(){return active&&ready&&!video.error;},
  reset:stop,
  dispose(){stop();disposed=true;video.removeEventListener("error",fail);}
 };
}
