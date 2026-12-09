export type DerbyFrame={bridge:number;q:number;arrival:number;film:number;filmTime:number;macro:number;macroScale:number;title:number};
export function derbyFrame(progress:number,compact?:boolean):DerbyFrame;
export function filmSeek(fraction:number,duration:number):number|null;
export function filmWeights(frame:DerbyFrame,ready:boolean):{film:number;arrival:number;macro:number};
