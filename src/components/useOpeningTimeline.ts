"use client";
import {useLayoutEffect,type RefObject} from "react";
import {isDefaultTimeline,timeSegment,mapOpeningTime,type OpeningTimeline} from "@/lib/opening-timeline";
/** Change native animation playback rates only at a phase boundary, not per frame. */
export function useOpeningTimeline(root:RefObject<HTMLElement|null>,opening:boolean,timeline:OpeningTimeline,duration:number,progress=0,scrub?:number){
 const {release,unfold,present}=timeline;
 useLayoutEffect(()=>{
  if(!opening||!root.current||typeof root.current.getAnimations!=="function")return;
  const t={release,unfold,present};
  if(scrub===undefined&&isDefaultTimeline(t))return;
  const list=root.current.getAnimations({subtree:true}).filter(a=>a.effect?.getTiming().iterations===1);
  if(!list.length)return;
  const ms=duration*1000,start=performance.now()-progress*ms;
  let timer:ReturnType<typeof setTimeout>|undefined;
  function apply(){
   const real=scrub===undefined?Math.min(1,(performance.now()-start)/ms):scrub;
   const segment=timeSegment(t,real);
   for(const animation of list){
    const timing=animation.effect!.getTiming(),d=Number(timing.duration);
    if(!Number.isFinite(d)||d<=0)continue;
    animation.currentTime=mapOpeningTime(t,real)*d+(timing.delay??0);
    if(scrub!==undefined||real>=1)animation.pause();
    else {animation.playbackRate=segment.rate*d/ms;animation.play()}
   }
   if(scrub===undefined&&real<1)timer=setTimeout(apply,Math.max(1,(segment.end-real)*ms));
  }
  apply();return()=>{if(timer)clearTimeout(timer)};
 },[root,opening,release,unfold,present,duration,progress,scrub]);
}
