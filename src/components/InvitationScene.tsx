"use client";
import type {Settings} from "@/lib/studio";
import {useRef} from "react";
import {SignatureMark} from "./SignatureMark";
import {useOpeningTimeline} from "./useOpeningTimeline";
import type {CSSProperties} from "react";
export function Petals({effects,paused=false}:{effects:Settings["effects"];paused?:boolean}){
 if(effects.petals==="none"||!effects.petalDensity)return null;
 return <div className={"tu-petals petals-"+effects.petals+(paused?" paused":"")} aria-hidden="true">{Array.from({length:effects.petalDensity},(_,i)=><i key={i} style={{"--x":(i*43+11)%100+"%","--fall":effects.petalSpeed+(i%5)*1.25+"s","--delay":-(i*2.73)+"s","--size":(9+i%5*3)+"px","--drift":(i%2?1:-1)*(30+i%6*12)+"px"} as CSSProperties}/>)}</div>
}
/** Real-size paper surfaces, separate hinge, liner, pocket and wax; no portrait assets. */
export function InvitationEnvelope({w,opening=false,progress=0,scrub}:{w:Settings;opening?:boolean;progress?:number;scrub?:number}){
 const scene=useRef<HTMLDivElement>(null);useOpeningTimeline(scene,opening,w.effects.timeline,w.effects.openingDuration,progress,scrub);
 return <div ref={scene} className={"physical-envelope "+(opening?"is-opening ":"")+"opening-"+w.effects.opening+(w.effects.hoverTilt&&w.effects.motionProfile!=="minimal"?" tilt-enabled":"")} style={{"--open-time":w.effects.openingDuration+"s"} as CSSProperties} aria-hidden="true">
  <div className="envelope-camera">
   <div className="envelope-body">
    <div className="paper-back"/><div className="paper-liner"/>
    <div className="invitation-card"><div className="invite-card-frame"><span className="card-crown">✧</span><SignatureMark w={w}/><small>THE WEDDING OF</small><strong>{w.groom}<em>&amp;</em>{w.bride}</strong><small>{w.dateLabel}</small><span className="card-crown">✧</span></div></div>
    <div className="paper-pocket pocket-left"/><div className="paper-pocket pocket-right"/><div className="paper-pocket pocket-bottom"/>
    <div className="paper-fold-edge"/>
    <div className="physical-flap"><div className="flap-face"/><div className="flap-inner"/></div>
    <div className="seal wax-seal"><span>{w.invitation.seal}</span></div>
   </div>
  </div>
 </div>
}
