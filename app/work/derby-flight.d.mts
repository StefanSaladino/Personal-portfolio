export const WALL_FT:number,WALL_HEIGHT_FT:number,GRAVITY:number,RELEASE_FT:number,SPEED_MIN:number,SPEED_MAX:number,ANGLE_MIN:number,ANGLE_MAX:number;
export type FlightModel={vx:number;vy:number;range:number;apex:number;landTime:number;wallTime:number;wallHeight:number;outcome:"short"|"clear"|"wall";duration:number};
export function flightModel(mph:number,angle:number):FlightModel;
export function flightPoint(model:FlightModel,seconds:number):{x:number;y:number};
export function flightTrace(model:FlightModel,count?:number):{x:number;y:number}[];
