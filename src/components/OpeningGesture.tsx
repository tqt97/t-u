"use client";
import {useRef} from "react";
import type {Settings} from "@/lib/studio";
import {InvitationEnvelope} from "./InvitationScene";
import {usePhysicalGesture} from "./usePhysicalGesture";
export function OpeningGesture({w,opening,disabled,onOpen,progress}:{w:Settings;opening:boolean;disabled:boolean;progress?:number;onOpen:(progress?:number)=>void}){
 const root=useRef<HTMLDivElement>(null);
 const enabled=w.effects.openingGesture!=="tap"&&w.effects.opening!=="instant"&&w.effects.motionProfile!=="minimal";
 const handlers=usePhysicalGesture(root,w,enabled,disabled,onOpen,"envelope");
 return <div className="envelope-interaction" ref={root}>
  <InvitationEnvelope w={w} opening={opening} progress={progress}/>
  <button className={"seal-target"+(enabled?" gesture-enabled":"")} aria-label="Chạm dấu sáp để mở thiệp" {...handlers} disabled={disabled}/>
 </div>
}
