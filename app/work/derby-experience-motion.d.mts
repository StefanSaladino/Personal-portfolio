export type DiamondPose={x:number;y:number;zoom:number;screenX:number;screenY:number;aerial:number;active:number};
export function diamondPose(position:number,compact?:boolean):DiamondPose;
export function coverFrame(width:number,height:number,pose:DiamondPose):{width:number;height:number;left:number;top:number};
export function diamondProgress(tops:number[],inset?:number):number;
export function diamondChapter(tops:number[],inset?:number):number;
