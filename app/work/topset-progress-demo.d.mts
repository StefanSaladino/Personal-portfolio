export type Mode = "weighted" | "bodyweight";
export type Observation = {kg:number;reps:number;mode:"weighted"|"plain"|"added"|"assisted"};
export type Example = {name:string;metric:string;unit:"kg"|"reps";baseline:Observation;cases:(Observation&{label:string})[]};
export const EXAMPLES:Record<Mode,Example>;
export function epley(kg:number,reps:number):number|null;
export function comparable(mode:Mode,observation:Observation):number|null;
export function compare(mode:Mode,index:number):{prior:number;latest:number|null;best:number;newBest:boolean;change:number|null;status:"not-comparable"|"new-best"|"matched"|"retained";volume:number|null};
