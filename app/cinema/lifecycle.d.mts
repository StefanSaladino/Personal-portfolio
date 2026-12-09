import type {RenderSize} from "./motion.mjs";
export type Layout="compact"|"wide";
export type CinemaFrame={progress:number;layout:Layout;size:RenderSize};
export type CinemaAdapter={render(frame:CinemaFrame):void;dispose():void};
export type CinemaScene={track:HTMLElement;stage:HTMLElement;create(context:{signal:AbortSignal;invalidate:()=>void}):CinemaAdapter|Promise<CinemaAdapter>;preload?(context:{signal:AbortSignal}):void|Promise<void>;inset?(layout:Layout):number;onError?(error:unknown):void};
export function mountCinema(scenes:readonly CinemaScene[],env?:Window):()=>void;
