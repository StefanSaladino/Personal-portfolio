export type ExamplePerson={name:string;note:string;lifts:number;exercises:string[];improvements:{id:string;prior:number|null;current:number}[];runs:number[]};
export type Scenario={id:string;label:string;title:string;detail:string;people:ExamplePerson[]};
export type ExampleScore={lifting:number;exercise:number;progression:number;cardio:number;total:number;liftingDay:boolean};
export const SCENARIOS:Scenario[];
export function weightedBonus(prior:number|null,current:number):number;
export function exampleScore(p:ExamplePerson):ExampleScore;
