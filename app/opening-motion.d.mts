export type OpeningFrame={intro:number;introLift:number;aperture:number;zoom:number;project:number;peel:number;titleZ:number;detailZ:number;titleX:number;detailY:number;light:number;shade:number;finish:number;fov:number;yaw:number;credit:number;progress:number};
export const TRACK:number[];
export function openingFrame(progress:number,mobile?:boolean):OpeningFrame;
