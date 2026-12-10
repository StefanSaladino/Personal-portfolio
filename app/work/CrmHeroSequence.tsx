"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { mountCinema } from "../cinema/lifecycle.mjs";
import { createStyleCache } from "../cinema/render-budget.mjs";
import { crmCaseFrame } from "./crm-case-motion.mjs";
import styles from "./CaseStudy.module.css";

/** Only this case-study hero is pinned, and only when it fits the viewport. */
export default function CrmHeroSequence({ children }: { children: ReactNode }) {
  const trackRef=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const track=trackRef.current;
    const stage=track?.querySelector<HTMLElement>(".case-hero");
    const surface=stage?.querySelector<HTMLElement>("[data-crm-case-surface]");
    const image=surface?.querySelector<HTMLImageElement>("[data-crm-case-photo]");
    if(!track||!stage||!surface||!image)return;
    // A direct chapter URL must keep its original anchor position.
    if(window.location.hash)return;
    const layers=Array.from(surface.querySelectorAll<SVGGElement>("[data-crm-case-layer]"));
    const reduce=window.matchMedia("(prefers-reduced-motion: reduce)");
    const short=window.matchMedia("(max-height: 550px)");
    let stop:(()=>void)|undefined;
    let alive=true,failed=false;
    const cache=createStyleCache(surface.style);
    const reset=()=>{cache.clear();layers.forEach(layer=>layer.removeAttribute("transform"));};
    const disable=()=>{stop?.();stop=undefined;track.removeAttribute("data-crm-motion");reset();};
    const sync=()=>{
      if(!alive)return;
      const fits=stage.getBoundingClientRect().height<=window.innerHeight-72+2;
      if(failed||reduce.matches||short.matches||!image.complete||image.naturalWidth===0||!fits){disable();return;}
      if(stop)return;
      track.setAttribute("data-crm-motion","true");
      stop=mountCinema([{
        track,stage,
        inset:()=>72,
        create(){
          let lastSpread:number|undefined;
          return {
            render({progress,layout}){
              const frame=crmCaseFrame(progress,layout==="compact");
              cache.set("--case-crm-blend",frame.blend.toFixed(4));
              cache.set("--case-crm-scale",frame.scale.toFixed(4));
              cache.set("--case-crm-x",frame.x.toFixed(3)+"%");
              cache.set("--case-crm-layers",frame.blend>0?"visible":"hidden");
              if(lastSpread!==frame.spread){
                lastSpread=frame.spread;
                layers.forEach(layer=>layer.setAttribute("transform","translate(0 "+((Number(layer.dataset.crmCaseLayer)-2)*frame.spread).toFixed(3)+")"));
              }
            },
            dispose:reset
          };
        },
        onError(){failed=true;track.removeAttribute("data-crm-motion");reset();}
      }]);
    };
    const error=()=>{failed=true;disable();};
    image.addEventListener("load",sync);
    image.addEventListener("error",error);
    reduce.addEventListener("change",sync);
    short.addEventListener("change",sync);
    window.addEventListener("resize",sync,{passive:true});
    const observer=typeof ResizeObserver==="function"?new ResizeObserver(sync):null;
    observer?.observe(stage);
    sync();
    return ()=>{
      alive=false;disable();observer?.disconnect();
      image.removeEventListener("load",sync);image.removeEventListener("error",error);
      reduce.removeEventListener("change",sync);short.removeEventListener("change",sync);
      window.removeEventListener("resize",sync);
    };
  },[]);
  return <div ref={trackRef} className={styles.crmSequence} data-crm-case-sequence="r04-04">{children}</div>;
}
