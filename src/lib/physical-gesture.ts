import {clamp01} from "./opening-timeline";
import type {Settings} from "./studio";
/** Geometry-specific pull direction, with a forgiving diagonal gesture on touch. */
export function gestureProgress(cover:Settings["effects"]["coverStyle"],dx:number,dy:number,width:number){
 const vertical=-dy;
 const sideways=Math.abs(dx);
 const travel=["gatefold","accordion","folio","ribbon"].includes(cover)?Math.max(sideways,vertical*.85):Math.max(vertical,sideways*.55);
 return clamp01(travel/Math.max(90,width*.40))*.8;
}
export function shouldOpen(progress:number,velocity:number){return progress>=.28||(progress>=.13&&velocity>=.002)}
