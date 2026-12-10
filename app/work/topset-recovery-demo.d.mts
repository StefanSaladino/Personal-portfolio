export type RecoveryStage={title:string;detail:string;device:number;server:number;revision:number|null;queue:string;receipt:boolean;attempt:number};
export type RecoveryPath={id:string;label:string;description:string;kind:"SAVE_SET"|"ADD_SET";stages:RecoveryStage[]};
export const RECOVERY_PATHS:RecoveryPath[];
export function advance(path:RecoveryPath,index:number):number;
export function previous(index:number):number;
