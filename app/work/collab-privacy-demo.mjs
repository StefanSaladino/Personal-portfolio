// Fictional, local-only illustration of migration 0010. This is NOT a security boundary.
export const PREDICTION="Espresso";
export const ANSWERS=Object.freeze(["Espresso","Cappuccino","Tea"]);
export const INITIAL=Object.freeze({phase:"pending",answer:null});
export function privacyEvent(state,action,answer){
 if(action==="reset")return INITIAL;
 if(action==="accept"&&state.phase==="pending")return {phase:"active",answer:null};
 if(action==="submit"&&state.phase==="active"&&ANSWERS.includes(answer))return {phase:"revealed",answer};
 return state;
}
export function perspective(state,role){
 const revealed=state.phase==="revealed",owner=role==="owner";
 return {prediction:owner||revealed?PREDICTION:null,submitted:revealed?state.answer:null,canAccept:!owner&&state.phase==="pending",canSubmit:!owner&&state.phase==="active",exactMatch:revealed?state.answer===PREDICTION:null,settlement:revealed?"awaiting_confirmation":null};
}
