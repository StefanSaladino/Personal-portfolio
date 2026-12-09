export function createStyleCache(style:Pick<CSSStyleDeclaration,"setProperty"|"removeProperty">):{set(key:string,value:string|number):boolean;clear():void};
export function visibleLayers(input:{out:number;blend:number;night:number;flare:number;productRadius:number;productSurface:number;departure:number;world:number;film:number;arrival:number;macro:number;gym:number;training:number;topDeparture:number}):Record<string,boolean>;
export function shouldSeek(q:number,begin:number,end:number,video:Pick<HTMLVideoElement,"readyState"|"seeking"|"currentTime">,target:number|null):boolean;

export function scopeFor(key:string):"stage"|"derby"|"product"|"collab";
export function createSeekGate(clock?:()=>number,schedule?:(f:()=>void,ms:number)=>unknown,cancel?:(id:unknown)=>void,interval?:number):{allow(invalidate:()=>void):boolean;reset():void};
export function createPaintCache(elements:Record<string,Element|null>):{set(key:string,on:boolean):boolean;clear():void};
