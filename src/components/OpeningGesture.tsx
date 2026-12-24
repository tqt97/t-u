"use client";
import {useRef,type PointerEvent} from "react";
import type {Settings} from "@/lib/studio";
import {InvitationEnvelope} from "./InvitationScene";
import {clamp01,mapOpeningTime} from "@/lib/opening-timeline";

/** Drag the same paper geometry the CSS opening uses; no React render per move. */
export function OpeningGesture({w,opening,disabled,onOpen,progress}:{w:Settings;opening:boolean;disabled:boolean;progress?:number;onOpen:(progress?:number)=>void}){
 const root=useRef<HTMLDivElement>(null);
 const start=useRef<{id:number;x:number;y:number;progress:number}|null>(null);
 const suppressClick=useRef(false);
 const gesture=w.effects.openingGesture!=="tap"&&w.effects.opening!=="instant";
 function reset(){root.current?.classList.remove("dragging");root.current?.style.removeProperty("--drag-delay");start.current=null}
 function down(e:PointerEvent<HTMLButtonElement>){
  if(!gesture||disabled||e.button!==0||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  suppressClick.current=false;start.current={id:e.pointerId,x:e.clientX,y:e.clientY,progress:0};e.currentTarget.setPointerCapture(e.pointerId);
 }
 function move(e:PointerEvent<HTMLButtonElement>){
  const a=start.current;if(!a||a.id!==e.pointerId||!root.current)return;
  const dy=a.y-e.clientY,dx=e.clientX-a.x;
  if(Math.hypot(dy,dx)<7&&!a.progress)return;
  a.progress=clamp01(Math.max(dy,Math.abs(dx)*.55)/Math.max(90,root.current.clientWidth*.46))*.80;
  root.current.style.setProperty("--drag-delay",(-mapOpeningTime(w.effects.timeline,a.progress)*w.effects.openingDuration)+"s");
  root.current.classList.add("dragging");suppressClick.current=true;
 }
 function up(e:PointerEvent<HTMLButtonElement>){
  const a=start.current;if(!a||a.id!==e.pointerId)return;
  start.current=null;
  if(a.progress>=.28){root.current?.classList.remove("dragging");onOpen(a.progress)}
  else reset();
 }
 return <div className="envelope-interaction" ref={root}>
  <InvitationEnvelope w={w} opening={opening} progress={progress}/>
  <button className={"seal-target"+(gesture?" gesture-enabled":"")} aria-label="Chạm dấu sáp để mở thiệp" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={reset} onLostPointerCapture={()=>{if(start.current)reset()}} onClick={()=>{if(suppressClick.current){suppressClick.current=false;return}reset();onOpen()}} disabled={disabled}/>
 </div>
}
