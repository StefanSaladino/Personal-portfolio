// Local editorial demonstration of a next-login surprise. No network or account.
export const NOTE="Coffee and a walk this weekend?";
export const STEPS=Object.freeze([
 Object.freeze({label:"Compose",title:"A thought, still yours.",detail:"The author prepares a surprise note for the other member of the shared space.",action:"Send example note",sender:"Draft",recipient:"Nothing received",location:0}),
 Object.freeze({label:"Pending",title:"Waiting for the right moment.",detail:"This example follows the next-login path. A pending surprise is not yet an ordinary received note.",action:"Open recipient’s app",sender:"Sent · Pending",recipient:"Not yet claimed",location:0}),
 Object.freeze({label:"Seen",title:"One update, two perspectives.",detail:"The recipient claims the pending note. The database claim sets seen_at when returning it, preventing the same pending surprise from reopening on refresh.",action:"Dismiss surprise",sender:"Seen",recipient:"Claimed · Seen",location:1}),
 Object.freeze({label:"Dismissed",title:"The moment becomes history.",detail:"Dismissal is recorded separately from the seen state. The app supports sent and received note history.",action:"Replay example",sender:"Seen",recipient:"Dismissed",location:1})
]);
export function nextNoteStep(step){
 return Number.isInteger(step)&&step>=0&&step<STEPS.length-1?step+1:0;
}
