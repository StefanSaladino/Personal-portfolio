export const CONTACT_WINDOW_MS:number;
export function pitchPlan(attempt:number):{release:number;contact:number;total:number};
export function swingResult(elapsed:number,contact:number):{delta:number;kind:"contact"|"early"|"late"};
export function meterPosition(delta:number):number;
