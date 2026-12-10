// Illustrative local trace of documented request ordering and date-idea persistence.
export const INITIAL=Object.freeze({saved:"idea",author:"idea",reader:"idea",phase:0,request:0,accepted:0,ignored:false});
export function traceEvent(state,event){
 switch(event){
  case "write":return state.phase===0?{...state,saved:"planned",author:"planned",phase:1}:state;
  case "read":return state.phase===1?{...state,reader:state.saved,phase:2}:state;
  case "newer":return state.phase===2?{...state,request:2,accepted:2,phase:3}:state;
  case "older":return state.phase===3?{...state,ignored:state.accepted===state.request,phase:4}:state;
  case "reset":return INITIAL;
  default:return state;
 }
}
export const EVENTS=Object.freeze(["write","read","newer","older","reset"]);
