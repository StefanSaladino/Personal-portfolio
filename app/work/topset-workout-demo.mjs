export const EXAMPLES = {
  "standard": {
    "label": "Working set",
    "stages": [
      [
        100,
        8
      ]
    ],
    "description": "Each working set has independent load, repetitions and completion state.",
    "record": "One standard set row"
  },
  "drop": {
    "label": "Drop set",
    "stages": [
      [
        100,
        8
      ],
      [
        80,
        10
      ],
      [
        60,
        12
      ]
    ],
    "description": "Multiple ordered stages belong to one logical drop set, not three separate set numbers.",
    "record": "One parent / Three ordered stages"
  },
  "pyramid": {
    "label": "Full pyramid",
    "stages": [
      [
        60,
        12
      ],
      [
        80,
        8
      ],
      [
        100,
        5
      ],
      [
        80,
        8
      ],
      [
        60,
        12
      ]
    ],
    "description": "A full pyramid stores ordered stages under a single working-set parent.",
    "record": "One parent / Five ordered stages"
  }
};
export function makeExample(variant){const v=EXAMPLES[variant];return {variant,sets:[{id:1,complete:variant==="standard",stages:v.stages.map(([kg,reps])=>({kg,reps}))}]};}
export function setAction(state,action){
 if(action.type==="copy"){
  if(state.variant!=="standard"||state.sets.length!==1)return state;
  const source=state.sets[0];
  return {...state,sets:[source,{id:2,complete:false,stages:source.stages.map(s=>({...s}))}]};
 }
 return {...state,sets:state.sets.map(set=>{
  if(set.id!==action.id)return set;
  if(action.type==="toggle")return {...set,complete:!set.complete};
  if(action.type==="reps"&&!set.complete&&Number.isInteger(action.stage)&&Number.isInteger(action.delta)&&Math.abs(action.delta)===1){
   return {...set,stages:set.stages.map((s,i)=>i===action.stage?{...s,reps:Math.max(1,Math.min(30,s.reps+action.delta))}:s)};
  }
  return set;
 })};
}
export function displayWeight(kg,unit){return Math.round((unit==="lb"?kg/0.45359237:kg)*100)/100;}
