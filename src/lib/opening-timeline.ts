/** Pure timeline, normalized to 0–1 and independent of renderer frame rate. */
export const clamp01=(n:number)=>Math.max(0,Math.min(1,n));
export function smoothStep(a:number,b:number,t:number){const x=clamp01((t-a)/(b-a));return x*x*(3-2*x)}
export function openingPose(t:number){
 t=clamp01(t);
 return {seal:smoothStep(.04,.24,t),hinge:smoothStep(.16,.56,t),extract:smoothStep(.43,.82,t),lift:smoothStep(.69,.94,t),dissolve:smoothStep(.91,1,t)};
}
