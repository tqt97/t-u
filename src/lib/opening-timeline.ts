/** Pure timeline, normalized to 0–1 and independent of renderer frame rate. */
export const clamp01=(n:number)=>Math.max(0,Math.min(1,n));
export function smoothStep(a:number,b:number,t:number){const x=clamp01((t-a)/(b-a));return x*x*(3-2*x)}
export function openingPose(t:number){
 t=clamp01(t);
 return {seal:smoothStep(.04,.24,t),hinge:smoothStep(.16,.56,t),extract:smoothStep(.43,.82,t),lift:smoothStep(.69,.94,t),dissolve:smoothStep(.91,1,t)};
}

/** Editable real-time boundaries map to the existing choreography reference points. */
export type OpeningTimeline={release:number;unfold:number;present:number};
export const defaultTimeline:OpeningTimeline={release:24,unfold:56,present:82};
export const timelinePoints=(t:OpeningTimeline)=>[0,t.release/100,t.unfold/100,t.present/100,1];
const reference=timelinePoints(defaultTimeline);
export const isDefaultTimeline=(t:OpeningTimeline)=>t.release===24&&t.unfold===56&&t.present===82;
export function timeSegment(t:OpeningTimeline,progress:number){
 const points=timelinePoints(t);const p=clamp01(progress);
 const i=Math.min(3,Math.max(0,points.findIndex((v,j)=>j>0&&p<v)-1));
 const index=p===1?3:i;
 const rate=(reference[index+1]-reference[index])/(points[index+1]-points[index]);
 return {mapped:reference[index]+(p-points[index])*rate,rate,end:points[index+1]};
}
export const mapOpeningTime=(t:OpeningTimeline,p:number)=>clamp01(timeSegment(t,p).mapped);
