export type Answer="Espresso"|"Cappuccino"|"Tea";
export type State=Readonly<{phase:"pending"|"active"|"revealed";answer:Answer|null}>;
export type Role="owner"|"partner";
export const PREDICTION:string;
export const ANSWERS:readonly Answer[];
export const INITIAL:State;
export function privacyEvent(state:State,action:string,answer?:Answer):State;
export function perspective(state:State,role:Role):{prediction:string|null;submitted:Answer|null;canAccept:boolean;canSubmit:boolean;exactMatch:boolean|null;settlement:string|null};
