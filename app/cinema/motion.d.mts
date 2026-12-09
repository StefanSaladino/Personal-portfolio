export type Vec3=[number,number,number];
export type CameraPose={position:Vec3;target:Vec3;fov:number};
export type CameraKeyframe=CameraPose & {at:number;ease?:"linear"|"smooth"|"smoother"};
export type RenderSize={width:number;height:number;cssWidth:number;cssHeight:number;dpr:number};
export function clamp01(v:number):number;
export function scrollProgress(top:number,trackHeight:number,stageHeight:number,inset?:number):number;
export function sampleCamera(frames:readonly CameraKeyframe[],progress:number):CameraPose;
export function selectScene(rects:readonly {top:number;bottom:number}[],height:number):number;
export function renderSize(width:number,height:number,dpr?:number,maxDpr?:number,maxPixels?:number):RenderSize|null;
