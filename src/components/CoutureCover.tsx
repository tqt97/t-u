"use client";
import {useRef,type PointerEvent} from "react";
import {useOpeningTimeline} from "./useOpeningTimeline";
import {clamp01,mapOpeningTime} from "@/lib/opening-timeline";
import type {Settings} from "@/lib/studio";
import {OpeningGesture} from "./OpeningGesture";
import {useMediaSource} from "./useMediaSource";
import Image from "next/image";
import {paperCovers} from "@/lib/design-tokens";

/** Foil, paper edges and debossed panels are real DOM surfaces, animated using transforms only. */
export function CoverArtwork({w,opening=false,progress=0,scrub}:{w:Settings;opening?:boolean;progress?:number;scrub?:number}){
 const style=w.effects.coverStyle;
 const scene=useRef<HTMLDivElement>(null);useOpeningTimeline(scene,opening,w.effects.timeline,w.effects.openingDuration,progress,scrub);
 if(!paperCovers.some(s=>s===style))return <WelcomeArtwork w={w} opening={opening} progress={progress} scrub={scrub}/>;
 return <div ref={scene} className={"couture-art cover-"+style+(opening?" artwork-opening":"")} style={{"--open-time":w.effects.openingDuration+"s"} as React.CSSProperties} aria-hidden="true">
   <div className="art-base">
     <div className="art-ground-shadow"/>
     <div className="art-card"><i className="foil-corner corner-tl"/><i className="foil-corner corner-br"/>
       <span className="art-flourish">✧</span><span className="art-monogram foil-type">{w.monogram}</span>
       <span className="art-kicker">THE WEDDING OF</span>
       <strong>{w.groom}<em>&amp;</em>{w.bride}</strong><span className="art-date">{w.dateLabel}</span><span className="art-flourish">✧</span>
     </div>
     {style==="heirloom"&&<><div className="heirloom-tray"><i className="heirloom-velvet"/><i className="heirloom-wall wall-front"/><i className="heirloom-wall wall-side"/></div><div className="heirloom-lid"><i className="heirloom-lid-inside"/><i className="heirloom-lid-edge"/><div className="heirloom-lid-face"><i className="foil-corner corner-tl"/><i className="foil-corner corner-br"/><span className="art-monogram foil-type">{w.monogram}</span><small>THE WEDDING INVITATION</small></div></div></>}
     {style==="accordion"&&<><div className="accordion-wing accordion-left"><div className="accordion-leaf leaf-outer"><i className="accordion-emboss"/></div><div className="accordion-leaf leaf-inner"><i className="accordion-emboss"/></div></div><div className="accordion-wing accordion-right"><div className="accordion-leaf leaf-inner"><i className="accordion-emboss"/></div><div className="accordion-leaf leaf-outer"><i className="accordion-emboss"/></div></div><div className="art-medallion"><span>{w.invitation.seal}</span></div></>}
     {style==="gatefold"&&<><div className="art-gate gate-left"><i className="panel-foil"/><i className="foil-corner corner-tl"/><i className="foil-corner corner-br"/><i className="panel-back"/></div><div className="art-gate gate-right"><i className="panel-foil"/><i className="foil-corner corner-tl"/><i className="foil-corner corner-br"/><i className="panel-back"/></div><div className="art-medallion"><span>{w.invitation.seal}</span></div></>}
     {style==="ribbon"&&<><div className="art-band"/><div className="art-ribbon"><i/><b/><i/></div><div className="art-ribbon-tail tail-left"/><div className="art-ribbon-tail tail-right"/></>}
     {style==="vellum"&&<><div className="art-sleeve"><span className="foil-type">{w.monogram}</span><small>WITH LOVE</small></div><div className="art-vellum-seal"><span>{w.invitation.seal}</span></div></>}
     {style==="folio"&&<><div className="art-leaves"/><div className="art-book"><span className="art-flourish">✧</span><span className="art-monogram foil-type">{w.monogram}</span><small>OUR WEDDING</small><span className="art-flourish">✧</span><i className="panel-back"/></div><div className="art-book-spine"/></>}
   </div>
 </div>
}
function WelcomeArtwork({w,opening,progress,scrub}:{w:Settings;opening:boolean;progress:number;scrub?:number}){
 const scene=useRef<HTMLDivElement>(null);useOpeningTimeline(scene,opening,w.effects.timeline,w.effects.openingDuration,progress,scrub);
 const style=w.effects.coverStyle;
 const src=useMediaSource(style==="portrait"?w.hero:"");
 return <div ref={scene} className={"welcome-art cover-"+style+(opening?" artwork-opening":"")} style={{"--open-time":w.effects.openingDuration+"s"} as React.CSSProperties} aria-hidden="true">
  {style==="curtain"&&<div className="theatre-stage"><span className="theatre-mark">{w.monogram}</span><div className="theatre-drape drape-left"/><div className="theatre-drape drape-right"/><span className="theatre-crest foil-type">{w.monogram}</span></div>}
  {style==="monogram"&&<div className="lumiere-stage"><i className="lumiere-ring ring-one"/><i className="lumiere-ring ring-two"/><span className="lumiere-mark foil-type">{w.monogram}</span><span className="lumiere-date">{w.dateLabel}</span></div>}
  {style==="portrait"&&<div className="premiere-stage">{src&&<Image src={src} alt="" fill sizes="(max-width:760px) 85vw, 540px" className="premiere-image" unoptimized={src.startsWith("blob:")||src.startsWith("data:")||src.startsWith("/api/")} /> }<div className="premiere-veil"/><span className="premiere-mark">{w.monogram}</span><span className="premiere-date">{w.dateLabel}</span></div>}
  {style==="direct"&&<div className="lumiere-stage direct-stage"><span className="lumiere-mark foil-type">{w.monogram}</span><span className="lumiere-date">Vào thẳng trang cưới</span></div>}
 </div>
}
type CoverProps={w:Settings;opening:boolean;disabled:boolean;progress?:number;onOpen:(progress?:number)=>void};
export function CoutureCover(props:CoverProps){
 if(props.w.effects.coverStyle==="envelope")return <OpeningGesture {...props}/>;
 return <PullCover key={props.w.effects.coverStyle} {...props}/>;
}
function PullCover({w,opening,disabled,onOpen,progress}:CoverProps){
 const paper=paperCovers.some(s=>s===w.effects.coverStyle);
 const root=useRef<HTMLDivElement>(null);
 const start=useRef<{id:number;x:number;y:number;progress:number}|null>(null);
 const suppress=useRef(false);
 const gesture=paper&&w.effects.openingGesture!=="tap"&&w.effects.opening!=="instant"&&w.effects.motionProfile!=="minimal";
 function reset(){start.current=null;const el=root.current;el?.classList.remove("art-dragging");el?.querySelector(".couture-art")?.classList.remove("artwork-opening");el?.style.removeProperty("--art-delay")}
 function down(e:PointerEvent<HTMLButtonElement>){suppress.current=false;if(!gesture||disabled||e.button!==0||matchMedia("(prefers-reduced-motion: reduce)").matches)return;start.current={id:e.pointerId,x:e.clientX,y:e.clientY,progress:0};e.currentTarget.setPointerCapture(e.pointerId)}
 function move(e:PointerEvent<HTMLButtonElement>){const a=start.current,el=root.current;if(!a||a.id!==e.pointerId||!el)return;const dy=a.y-e.clientY,dx=Math.abs(e.clientX-a.x);if(Math.hypot(dx,dy)<7&&!a.progress)return;a.progress=clamp01(Math.max(dy,dx*.75)/Math.max(90,el.clientWidth*.42))*.8;el.style.setProperty("--art-delay",(-mapOpeningTime(w.effects.timeline,a.progress)*w.effects.openingDuration)+"s");el.classList.add("art-dragging");el.querySelector(".couture-art")?.classList.add("artwork-opening");suppress.current=true;}
 function up(e:PointerEvent<HTMLButtonElement>){const a=start.current;if(!a||a.id!==e.pointerId)return;start.current=null;if(a.progress>=.28){root.current?.classList.remove("art-dragging");onOpen(a.progress)}else reset()}
 return <div ref={root} className={"envelope-interaction couture-interaction"+(!paper?" welcome-interaction":"")+(w.effects.hoverTilt&&w.effects.motionProfile!=="minimal"?" tilt-enabled":"")}>
  <CoverArtwork w={w} opening={opening} progress={progress}/>
  <button className={"art-hit"+(gesture?" art-gesture":"")} aria-label={paper?"Chạm tấm thiệp để mở":"Bắt đầu trải nghiệm"} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={reset} onLostPointerCapture={()=>{if(start.current)reset()}} onClick={()=>{if(suppress.current){suppress.current=false;return}reset();onOpen()}} disabled={disabled}/>
 </div>
}
