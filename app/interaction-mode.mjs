// Pointer clicks must not leave a keyboard-style outline; keyboard navigation stays native.
export function mountInteractionMode(doc){
 const root=doc.documentElement;
 const pointer=()=>{root.setAttribute("data-input-modality","pointer");};
 const keyboard=e=>{if(!["Shift","Control","Alt","Meta"].includes(e.key))root.removeAttribute("data-input-modality");};
 doc.addEventListener("pointerdown",pointer,true);
 doc.addEventListener("keydown",keyboard,true);
 return ()=>{doc.removeEventListener("pointerdown",pointer,true);doc.removeEventListener("keydown",keyboard,true);root.removeAttribute("data-input-modality");};
}
