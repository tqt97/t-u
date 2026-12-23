"use client";
import type {Settings} from "@/lib/studio";
import {OpeningGesture} from "./OpeningGesture";
import {useMediaSource} from "./useMediaSource";
import Image from "next/image";
import {paperCovers} from "@/lib/design-tokens";

/** Foil, paper edges and debossed panels are real DOM surfaces, animated using transforms only. */
export function CoverArtwork({w,opening=false}:{w:Settings;opening?:boolean}){
 const style=w.effects.coverStyle;
 if(!paperCovers.some(s=>s===style))return <WelcomeArtwork w={w} opening={opening}/>;
 return <div className={"couture-art cover-"+style+(opening?" artwork-opening":"")} style={{"--open-time":w.effects.openingDuration+"s"} as React.CSSProperties} aria-hidden="true">
   <div className="art-base">
     <div className="art-ground-shadow"/>
     <div className="art-card">
       <span className="art-flourish">✧</span><span className="art-monogram foil-type">{w.monogram}</span>
       <span className="art-kicker">THE WEDDING OF</span>
       <strong>{w.groom}<em>&amp;</em>{w.bride}</strong><span className="art-date">{w.dateLabel}</span><span className="art-flourish">✧</span>
     </div>
     {style==="gatefold"&&<><div className="art-gate gate-left"><i className="panel-foil"/><i className="panel-back"/></div><div className="art-gate gate-right"><i className="panel-foil"/><i className="panel-back"/></div><div className="art-medallion"><span>{w.invitation.seal}</span></div></>}
     {style==="ribbon"&&<><div className="art-band"/><div className="art-ribbon"><i/><b/><i/></div><div className="art-ribbon-tail tail-left"/><div className="art-ribbon-tail tail-right"/></>}
     {style==="vellum"&&<><div className="art-sleeve"><span className="foil-type">{w.monogram}</span><small>WITH LOVE</small></div><div className="art-vellum-seal"><span>{w.invitation.seal}</span></div></>}
     {style==="folio"&&<><div className="art-leaves"/><div className="art-book"><span className="art-flourish">✧</span><span className="art-monogram foil-type">{w.monogram}</span><small>OUR WEDDING</small><span className="art-flourish">✧</span><i className="panel-back"/></div><div className="art-book-spine"/></>}
   </div>
 </div>
}
function WelcomeArtwork({w,opening}:{w:Settings;opening:boolean}){
 const style=w.effects.coverStyle;
 const src=useMediaSource(style==="portrait"?w.hero:"");
 return <div className={"welcome-art cover-"+style+(opening?" artwork-opening":"")} style={{"--open-time":w.effects.openingDuration+"s"} as React.CSSProperties} aria-hidden="true">
  {style==="curtain"&&<div className="theatre-stage"><span className="theatre-mark">{w.monogram}</span><div className="theatre-drape drape-left"/><div className="theatre-drape drape-right"/><span className="theatre-crest foil-type">{w.monogram}</span></div>}
  {style==="monogram"&&<div className="lumiere-stage"><i className="lumiere-ring ring-one"/><i className="lumiere-ring ring-two"/><span className="lumiere-mark foil-type">{w.monogram}</span><span className="lumiere-date">{w.dateLabel}</span></div>}
  {style==="portrait"&&<div className="premiere-stage">{src&&<Image src={src} alt="" fill sizes="(max-width:760px) 85vw, 540px" className="premiere-image" unoptimized={src.startsWith("blob:")||src.startsWith("data:")||src.startsWith("/api/")} /> }<div className="premiere-veil"/><span className="premiere-mark">{w.monogram}</span><span className="premiere-date">{w.dateLabel}</span></div>}
  {style==="direct"&&<div className="lumiere-stage direct-stage"><span className="lumiere-mark foil-type">{w.monogram}</span><span className="lumiere-date">Vào thẳng trang cưới</span></div>}
 </div>
}
export function CoutureCover({w,opening,disabled,onOpen}:{w:Settings;opening:boolean;disabled:boolean;onOpen:(progress?:number)=>void}){
 if(w.effects.coverStyle==="envelope")return <OpeningGesture w={w} opening={opening} disabled={disabled} onOpen={onOpen}/>;
 const paper=paperCovers.some(s=>s===w.effects.coverStyle);
 return <div className={"envelope-interaction couture-interaction"+(!paper?" welcome-interaction":"")+(w.effects.hoverTilt&&w.effects.motionProfile!=="minimal"?" tilt-enabled":"")}>
  <CoverArtwork w={w} opening={opening}/>
  <button className="art-hit" aria-label={paper?"Chạm tấm thiệp để mở":"Bắt đầu trải nghiệm"} onClick={()=>onOpen()} disabled={disabled}/>
 </div>
}
