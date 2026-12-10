export const NOTE:string;
export const STEPS:readonly Readonly<{label:string;title:string;detail:string;action:string;sender:string;recipient:string;location:number}>[];
export function nextNoteStep(step:number):number;
