"use client";
import {InvitationEnvelope,Petals} from "./InvitationScene";
import OpeningPlayer from "./OpeningPlayer";
import {useMediaSource} from "./useMediaSource";
import {useCallback,useEffect,useRef,useState,type ComponentType} from "react";
import {ArrowUpRight,Music2,Pause,Play} from "lucide-react";
import {useReportWebVitals} from "next/web-vitals";
import type {Settings} from "@/lib/studio";
import {loadGuestSettings,resolveGuestToken,trackGuest} from "@/lib/guest-settings";
import type {GuestInvitation,WeddingBodyProps} from "./WeddingBody";

const isClosed=(w:Settings)=>w.thankYou.enabled||(w.thankYou.autoAfterWedding&&Date.now()>=Date.parse(w.events[1].end));

/** Only the cover is hydrated initially. No 3D engine, gallery or Zod on a clean local visit. */
export default function WeddingExperience({initialSettings}:{initialSettings:Settings}){
 const [w,setW]=useState(initialSettings);
 const [settingsError,setSettingsError]=useState(false);
 const [settingsReady,setSettingsReady]=useState(false);
 const [introPaused,setIntroPaused]=useState(false);
 const [opened,setOpened]=useState(false);
 const [opening,setOpening]=useState(false);
 const [cssOpening,setCssOpening]=useState(false);
 const [webgl,setWebgl]=useState(false);
 const [Body,setBody]=useState<ComponentType<WeddingBodyProps>|null>(null);
 const [bodyError,setBodyError]=useState(false);
 const [guest,setGuest]=useState("Bạn & gia đình");
 const [playing,setPlaying]=useState(false);
 const [audioError,setAudioError]=useState(false);
 const [invite,setInvite]=useState<GuestInvitation>({maxGuests:6,invalid:false,loading:false});
 const [after,setAfter]=useState(false);
 const [reduced,setReduced]=useState(false);
 const audio=useRef<HTMLAudioElement>(null);
 const musicSrc=useMediaSource(w.music.src);
 const openingTimer=useRef<ReturnType<typeof setTimeout>|null>(null);
 const currentSettings=useRef(w);
 const configLoaded=useRef(false);
 const interaction=useRef(false);
 useEffect(()=>{currentSettings.current=w},[w]);
 useEffect(()=>()=>{if(openingTimer.current)clearTimeout(openingTimer.current)},[]);
 useEffect(()=>{const mq=matchMedia("(prefers-reduced-motion: reduce)");const update=()=>setReduced(mq.matches);const t=setTimeout(update,0);mq.addEventListener("change",update);return()=>{clearTimeout(t);mq.removeEventListener("change",update)}},[]);
 useEffect(()=>{if(opened&&Body)return;document.body.style.overflow="hidden";return()=>{document.body.style.overflow=""}},[opened,Body]);
 const toggleMusic=useCallback(async()=>{
  const a=audio.current;if(!a)return;
  if(!a.paused){a.pause();try{localStorage.setItem("qu-music","off")}catch{};return}
  try{a.volume=w.effects.musicVolume;await a.play();setAudioError(false);try{localStorage.setItem("qu-music","on")}catch{}}
  catch{setAudioError(true)}
 },[w.effects.musicVolume]);
 // Vitals and PWA are noncritical work; analytics is best-effort.
 useReportWebVitals(metric=>{if(configLoaded.current&&currentSettings.current.analytics)void trackGuest(currentSettings.current,metric.name,metric.value)});
 useEffect(()=>{
  let active=true;let viewTimer:ReturnType<typeof setTimeout>|undefined;
  const params=new URLSearchParams(location.search);const token=params.get("invite");
  const resolve=async()=>{if(!token){setGuest(params.get("guest")?.trim().slice(0,100)||"Bạn & gia đình");return}
   setInvite({token,maxGuests:6,invalid:true,loading:true});
   try{const found=await resolveGuestToken(token);if(active){setGuest(found.name);setInvite({token,maxGuests:found.max_guests,invalid:false,loading:false})}}
   catch{if(active)setInvite({token,maxGuests:6,invalid:true,loading:false})}
  };
  void resolve();
  void loadGuestSettings().then(settings=>{if(active){currentSettings.current=settings;configLoaded.current=true;setW(settings);setAfter(isClosed(settings));if(settings.analytics)viewTimer=setTimeout(()=>void trackGuest(settings,"view"),250)}})
   .catch(()=>{if(active)setSettingsError(true)}).finally(()=>{if(active)setSettingsReady(true)});
  const sw=setTimeout(()=>{if("serviceWorker" in navigator)void navigator.serviceWorker.register("/sw.js").catch(()=>{})},1200);
  return()=>{active=false;clearTimeout(sw);if(viewTimer)clearTimeout(viewTimer)};
 },[]);
 const finish=useCallback(()=>{if(openingTimer.current)clearTimeout(openingTimer.current);setWebgl(false);setCssOpening(false);setOpened(true);window.scrollTo(0,0)},[]);
 const startCss=useCallback(()=>{setWebgl(false);setCssOpening(true);if(openingTimer.current)clearTimeout(openingTimer.current);openingTimer.current=setTimeout(finish,w.effects.openingDuration*1000)},[finish,w.effects.openingDuration]);
 function openInvitation(){
  if(interaction.current||opened||invite.loading||!settingsReady||settingsError)return;
  interaction.current=true;setOpening(true);if(w.analytics)void trackGuest(w,"open");
  let muted=false;try{muted=localStorage.getItem("qu-music")==="off"}catch{}
  if(!muted&&w.effects.musicAutoplay)void toggleMusic();
  void import("./WeddingBody").then(m=>setBody(()=>m.default)).catch(()=>setBodyError(true));
  if(reduced||matchMedia("(prefers-reduced-motion: reduce)").matches||w.effects.opening==="instant"){finish();return}
  if(w.effects.openingEngine==="css"||w.effects.opening==="classic"){startCss();return}
  setWebgl(true);
  // Guaranteed escape even if context creation or imports stall.
  openingTimer.current=setTimeout(finish,11000);
 }
 const ready=opened&&Body;
 return <div className={"wedding-root theme-"+w.theme+" paper-"+w.invitation.paper+" font-"+w.invitation.font} style={{"--custom-accent":w.invitation.accent} as React.CSSProperties}>
  <audio ref={audio} src={musicSrc||undefined} preload="none" loop onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)} onError={()=>setAudioError(true)}/>
  {!ready&&<div className={"intro-screen tu-intro"+(cssOpening?" intro-opening":"")} style={{"--open-time":w.effects.openingDuration+"s"} as React.CSSProperties}>
    <div className="intro-paper tu-paper">
      {w.effects.introPetals&&!reduced&&<Petals effects={w.effects} paused={introPaused||webgl}/>}
      <div className="intro-top"><span className="monogram" aria-label={w.monogram}><span>{w.monogram[0]}</span><span>{w.monogram.slice(1)}</span></span><span className="eyebrow">AN INVITATION TO LOVE</span></div>
      <div className="intro-inner"><span className="eyebrow">{w.invitation.headline}</span><h1>{guest}</h1><p>{w.invitation.subtitle}</p>
        <div className="envelope-interaction"><InvitationEnvelope w={w} opening={cssOpening}/><button className="seal-target" aria-label="Chạm dấu sáp để mở thiệp" onClick={openInvitation} disabled={opening||invite.loading||!settingsReady||settingsError}/></div>
        <button className="button dark open-button" onClick={openInvitation} disabled={opening||invite.loading||!settingsReady||settingsError||bodyError}>{bodyError?"Chưa tải được nội dung":settingsError?"Chưa tải được thiệp":invite.loading||!settingsReady?"Đang kiểm tra thiệp...":opening?"Đang mở thiệp...":w.invitation.button}<ArrowUpRight size={18}/></button>
        {(settingsError||bodyError)&&<button className="button outline" onClick={()=>location.reload()}>Thử tải lại</button>}<span className="music-hint"><Music2 size={13}/> Thiệp có nhạc nền</span>{invite.invalid&&!invite.loading&&<p className="invite-warning" role="status">Thiệp riêng không hợp lệ. Bạn vẫn có thể xem nội dung công khai.</p>}
      </div>
      {w.effects.introPetals&&w.effects.petals!=="none"&&!reduced&&<button className="intro-pause" aria-label={introPaused?"Tiếp tục hoa rơi":"Dừng hoa rơi"} onClick={()=>setIntroPaused(p=>!p)}>{introPaused?<Play size={14}/>:<Pause size={14}/>}</button>}<div className="intro-footer"><span>WITH LOVE, ALWAYS.</span><span>{w.dateLabel}</span></div>
      {webgl&&<OpeningPlayer w={w} onFinish={finish} onFallback={startCss}/>}
    </div>
  </div>}
  {ready&&<Body w={w} guest={guest} invite={invite} after={after} reduced={reduced} playing={playing} audioError={audioError} toggleMusic={toggleMusic}/>}
 </div>
}
