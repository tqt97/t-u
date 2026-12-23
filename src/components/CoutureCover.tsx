"use client";
import type {Settings} from "@/lib/studio";
import {OpeningGesture} from "./OpeningGesture";

/** Distinct stationery silhouettes; CSS transforms only. Envelope retains pointer/WebGL mode. */
export function CoverArtwork({w,opening=false}:{w:Settings;opening?:boolean}){
 const style=w.effects.coverStyle;
 return <div className={"couture-art cover-"+style+(opening?" artwork-opening":"")} style={{"--open-time":w.effects.openingDuration+"s"} as React.CSSProperties} aria-hidden="true">
   <div className="art-base">
     <div className="art-card">
       <span className="art-flourish">✦</span><span className="art-monogram">{w.monogram}</span>
       <span className="art-kicker">THE WEDDING OF</span>
       <strong>{w.groom}<em>&amp;</em>{w.bride}</strong><span className="art-date">{w.dateLabel}</span><span className="art-flourish">✦</span>
     </div>
     {style==="gatefold"&&<><div className="art-gate gate-left"/><div className="art-gate gate-right"/><div className="art-medallion">{w.invitation.seal}</div></>}
     {style==="ribbon"&&<><div className="art-band"/><div className="art-ribbon"><i/><b/><i/></div><div className="art-ribbon-tail tail-left"/><div className="art-ribbon-tail tail-right"/></>}
     {style==="vellum"&&<><div className="art-sleeve"><span>{w.monogram}</span><small>WITH LOVE</small></div><div className="art-vellum-seal">{w.invitation.seal}</div></>}
     {style==="folio"&&<><div className="art-book"><span className="art-flourish">✦</span><span className="art-monogram">{w.monogram}</span><small>OUR WEDDING</small><span className="art-flourish">✦</span></div><div className="art-book-spine"/></>}
   </div>
 </div>
}
export function CoutureCover({w,opening,disabled,onOpen}:{w:Settings;opening:boolean;disabled:boolean;onOpen:(progress?:number)=>void}){
 if(w.effects.coverStyle==="envelope")return <OpeningGesture w={w} opening={opening} disabled={disabled} onOpen={onOpen}/>;
 return <div className="envelope-interaction couture-interaction">
  <CoverArtwork w={w} opening={opening}/>
  <button className="art-hit" aria-label="Chạm tấm thiệp để mở" onClick={()=>onOpen()} disabled={disabled}/>
 </div>
}
