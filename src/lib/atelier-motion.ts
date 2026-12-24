/** Runtime-only measurements; no user data or device identifiers. */
export function frameSummary(frames:readonly number[]){
 const valid=frames.filter(n=>Number.isFinite(n)&&n>0).sort((a,b)=>a-b);
 const percentile=(p:number)=>valid.length?Math.round(valid[Math.max(0,Math.ceil(valid.length*p)-1)]*10)/10:null;
 return {frames:valid.length,p50:percentile(.5),p95:percentile(.95),slow:valid.filter(n=>n>34).length,fps:valid.length?Math.round(1000*valid.length/valid.reduce((a,b)=>a+b,0)):null};
}
/** Critically damped return, normalized to finish exactly at zero. */
export function returnProgress(from:number,t:number){
 const x=Math.max(0,Math.min(1,t));return Math.max(0,Math.min(1,from))*Math.max(0,(Math.exp(-7*x)*(1+7*x)-8*Math.exp(-7))/(1-8*Math.exp(-7)));
}
