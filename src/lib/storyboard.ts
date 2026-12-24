import type {Settings,StoryboardShot} from "./studio";
/** Same de-duplicated source set as legacy cinematic reel. */
export function heroSources(w:Settings){
 return [w.hero,...(w.cinemaShots.length?w.cinemaShots:w.gallery.map(g=>g.src)),w.closingPhoto].filter((x,i,a)=>a.indexOf(x)===i).slice(0,9);
}
export function defaultShot(w:Settings,sourceIndex:number):StoryboardShot{
 return {sourceIndex,duration:w.effects.shotDuration,transition:w.effects.heroTransition,motion:w.effects.heroMotion,focus:w.effects.heroFocus,dissolve:w.effects.heroDissolve};
}
export function storyboardPlan(w:Settings){
 const sources=heroSources(w);
 const existing=w.effects.storyboard.filter(s=>s.sourceIndex<sources.length);
 const plan=[...existing,...sources.flatMap((_,i)=>existing.some(s=>s.sourceIndex===i)?[]:[defaultShot(w,i)])];
 return plan.map(s=>({...s,src:sources[s.sourceIndex]}));
}
export const heroFocusStyle=(focus:StoryboardShot["focus"])=>focus==="top"?"center 24%":focus==="bottom"?"center 76%":"center";
