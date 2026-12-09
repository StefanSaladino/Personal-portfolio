export type OpeningFrame={scale:number;x:number;y:number;yaw:number;pitch:number;split:number;ambient:number;shade:number;copy:number;exit:number};
export const TRACK: number[][];
export function openingFrame(progress:number,mobile?:boolean):OpeningFrame;
