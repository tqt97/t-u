"use client";
import {useEffect,useRef,type PointerEvent,type RefObject} from "react";
import {mapOpeningTime} from "@/lib/opening-timeline";
import {returnProgress} from "@/lib/atelier-motion";
import {gestureProgress,shouldOpen} from "@/lib/physical-gesture";
import type {Settings} from "@/lib/studio";
/** One pointer, one frame write; release continues from the exact mapped timeline. */
export function usePhysicalGesture(root:RefObject<HTMLDivElement|null>,w:Settings,enabled:boolean,disabled:boolean,onOpen:(p?:number)=>void,kind:"art"|"envelope"){
 const drag=useRef<{id:number;x:number;y:number;p:number;at:number;v:number;width:number}|null>(null);
 const frame=useRef(0),suppress=useRef(false);
 const css=kind==="art"?"art-dragging":"dragging",delay=kind==="art"?"--art-delay":"--drag-delay";
 const draw=(p:number)=>{const el=root.current;if(!el)return;el.style.setProperty(delay,(-mapOpeningTime(w.effects.timeline,p)*w.effects.openingDuration)+"s");el.classList.add(css);if(kind==="art")el.querySelector(".couture-art")?.classList.add("artwork-opening")};
 function stop(){cancelAnimationFrame(frame.current);frame.current=0}
 function reset(){stop();drag.current=null;const el=root.current;el?.classList.remove(css);el?.style.removeProperty(delay);if(kind==="art")el?.querySelector(".couture-art")?.classList.remove("artwork-opening")}
 function settle(p:number){
  if(!p||w.effects.atelierDetail==="heritage"){reset();return}
  stop();drag.current=null;const start=performance.now();
  const tick=(now:number)=>{const t=(now-start)/w.effects.atelierReturn;draw(returnProgress(p,t));if(t<1)frame.current=requestAnimationFrame(tick);else reset()};
  frame.current=requestAnimationFrame(tick);
 }
 useEffect(()=>()=>cancelAnimationFrame(frame.current),[]);
 return {
  onPointerDown(e:PointerEvent<HTMLButtonElement>){suppress.current=false;if(!enabled||disabled||e.button!==0||!e.isPrimary||matchMedia("(prefers-reduced-motion: reduce)").matches)return;reset();drag.current={id:e.pointerId,x:e.clientX,y:e.clientY,p:0,at:performance.now(),v:0,width:root.current?.clientWidth||320};e.currentTarget.setPointerCapture(e.pointerId)},
  onPointerMove(e:PointerEvent<HTMLButtonElement>){const a=drag.current;if(!a||a.id!==e.pointerId)return;const dx=e.clientX-a.x,dy=e.clientY-a.y;if(Math.hypot(dx,dy)<7&&!a.p)return;const p=gestureProgress(w.effects.coverStyle,dx,dy,a.width),now=performance.now();a.v=(p-a.p)/Math.max(8,now-a.at);a.p=p;a.at=now;suppress.current=true;if(!frame.current)frame.current=requestAnimationFrame(()=>{frame.current=0;if(drag.current)draw(drag.current.p)})},
  onPointerUp(e:PointerEvent<HTMLButtonElement>){const a=drag.current;if(!a||a.id!==e.pointerId)return;stop();drag.current=null;if(shouldOpen(a.p,performance.now()-a.at<100?a.v:0)){draw(a.p);root.current?.classList.remove(css);onOpen(a.p)}else settle(a.p)},
  onPointerCancel(){if(drag.current)settle(drag.current.p);else reset()},onLostPointerCapture(){if(drag.current)settle(drag.current.p)},
  onClick(){if(suppress.current){suppress.current=false;return}reset();onOpen()}
 }
}
