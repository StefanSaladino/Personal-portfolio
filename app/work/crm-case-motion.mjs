// Reversible case-study camera and layer timeline.
export function crmCaseFrame(progress,compact=false){
 const p=Number.isFinite(progress)?Math.max(0,Math.min(1,progress)):0;
 const smooth=(a,b)=>{const t=Math.max(0,Math.min(1,(p-a)/(b-a)));return t*t*(3-2*t);};
 const approach=smooth(.02,.24),blend=smooth(.16,.32),open=smooth(.27,.73);
 return {blend,spread:open*(compact?20:27),scale:1+(compact?.045:.085)*approach-(compact?.025:.045)*open,x:-(compact?.5:2.3)*approach+(.5*open)};
}
