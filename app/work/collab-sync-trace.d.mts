export type TraceState=Readonly<{saved:string;author:string;reader:string;phase:number;request:number;accepted:number;ignored:boolean}>;
export const INITIAL:TraceState;
export const EVENTS:readonly string[];
export function traceEvent(state:TraceState,event:string):TraceState;
