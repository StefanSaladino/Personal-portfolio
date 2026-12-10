// Use a face-on native layout for settled desktop device screens.
export function displayPose(collab,top,sync,workout,compact=false){
 const smooth=(a,b)=>{const t=Math.max(0,Math.min(1,(top.q-a)/(b-a)));return t*t*(3-2*t);};
 const warmYaw=compact?collab.leftYaw:-85*(1-collab.left);
 const coolYaw=compact?collab.rightYaw+top.yaw-12:85*(1-collab.right)+top.yaw-12+12*smooth(0,.14)+8*smooth(.48,.76);
 const warmScale=1+(compact?.06:.13)*sync.focus;
 const coolScale=warmScale*top.scale*workout.phoneScale;
 return {warmYaw,coolYaw,warmScale,coolScale,warmFlat:!compact&&collab.left===1,coolFlat:!compact&&collab.right===1&&(top.q===0||top.q>=.76)};
}
