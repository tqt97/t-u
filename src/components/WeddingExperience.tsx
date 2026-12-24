"use client";
import {Petals} from "./InvitationScene";
import OpeningPlayer from "./OpeningPlayer";
import {SignatureMark} from "./SignatureMark";
import {CoutureCover} from "./CoutureCover";
import type {QuickSettingsProps} from "./QuickSettings";
import {browserProfile,invitationEngine,runtimeSettings,type DeviceProfile} from "@/lib/motion-policy";
import {designClasses,designStyle,paperCovers} from "@/lib/design-tokens";
import {useWeddingAudio} from "./useWeddingAudio";
import {useCallback,useEffect,useMemo,useRef,useState,type ComponentType} from "react";
import {ArrowUpRight,Hand,Pause,Play,Settings2,Music2,VolumeX} from "lucide-react";
import {useReportWebVitals} from "next/web-vitals";
import type {Settings} from "@/lib/studio";
import {loadGuestSettings,resolveGuestToken,trackGuest,warmArrivalMaterial} from "@/lib/guest-settings";
import type {GuestInvitation,WeddingBodyProps} from "./WeddingBody";

const isClosed=(w:Settings)=>w.thankYou.enabled||(w.thankYou.autoAfterWedding&&Date.now()>=Date.parse(w.events[1].end));

/** Only the cover is hydrated initially. No 3D engine, gallery or Zod on a clean local visit. */
export default function WeddingExperience({initialSettings}:{initialSettings:Settings}){
 const [w,setW]=useState(initialSettings);
 const [device,setDevice]=useState<DeviceProfile>({coarse:false,cores:8});
 const [pageHidden,setPageHidden]=useState(false);
 const runtime=useMemo(()=>runtimeSettings(w,device),[w,device]);
 const [settingsError,setSettingsError]=useState(false);
 const [settingsReady,setSettingsReady]=useState(false);
 const [localMode,setLocalMode]=useState(false);
 const [quickOpen,setQuickOpen]=useState(false);
 const [Quick,setQuick]=useState<ComponentType<QuickSettingsProps>|null>(null);
 const [introPaused,setIntroPaused]=useState(false);
 const [decorationReady,setDecorationReady]=useState(false);
 const [opened,setOpened]=useState(false);
 const [coverGone,setCoverGone]=useState(false);
 const [opening,setOpening]=useState(false);
 const [openingProgress,setOpeningProgress]=useState(0);
 const [cssOpening,setCssOpening]=useState(false);
 const [webgl,setWebgl]=useState(false);
 const [Body,setBody]=useState<ComponentType<WeddingBodyProps>|null>(null);
 const [bodyError,setBodyError]=useState(false);
 const [heroReady,setHeroReady]=useState(false);
 const markHeroReady=useCallback(()=>setHeroReady(true),[]);
 const [guest,setGuest]=useState("Bạn & gia đình");

 const [invite,setInvite]=useState<GuestInvitation>({maxGuests:6,invalid:false,loading:false});
 const [after,setAfter]=useState(false);
 const [reduced,setReduced]=useState(false);
 const sound=useWeddingAudio(w);
 const {audio,src:musicSrc,playing,error:audioError,toggle:toggleMusic}=sound;
 const openingTimer=useRef<ReturnType<typeof setTimeout>|null>(null);
 const currentSettings=useRef(w);
 const configLoaded=useRef(false);
 const interaction=useRef(false);
 const gestureProgress=useRef(0);
 const bodyPromise=useRef<Promise<typeof import("./WeddingBody")>|null>(null);
 const warmBody=useCallback(()=>{if(!bodyPromise.current)bodyPromise.current=import("./WeddingBody").catch(e=>{bodyPromise.current=null;throw e});return bodyPromise.current},[]);
 useEffect(()=>{currentSettings.current=w},[w]);
 useEffect(()=>()=>{if(openingTimer.current)clearTimeout(openingTimer.current)},[]);
 useEffect(()=>{const mq=matchMedia("(prefers-reduced-motion: reduce)");const update=()=>setReduced(mq.matches);const t=setTimeout(update,0);mq.addEventListener("change",update);return()=>{clearTimeout(t);mq.removeEventListener("change",update)}},[]);
 useEffect(()=>{if(coverGone)return;document.body.style.overflow="hidden";return()=>{document.body.style.overflow=""}},[coverGone]);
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
  void loadGuestSettings().then(async ({settings,mode})=>{await warmArrivalMaterial(settings);if(active){setDevice(browserProfile());setLocalMode(mode==="demo");currentSettings.current=settings;configLoaded.current=true;setW(settings);setAfter(isClosed(settings));setSettingsReady(true);
   if(settings.effects.coverStyle==="direct"){
    interaction.current=true;setOpening(true);setOpened(true);
    void warmBody().then(m=>{if(active)setBody(()=>m.default)}).catch(()=>{if(active)setBodyError(true)});
   }
   if(settings.analytics)viewTimer=setTimeout(()=>void trackGuest(settings,"view"),250)}})
   .catch(()=>{if(active)setSettingsError(true)}).finally(()=>{if(active)setSettingsReady(true)});
  const sw=setTimeout(()=>{if("serviceWorker" in navigator)void navigator.serviceWorker.register("/sw.js").catch(()=>{})},1200);
  return()=>{active=false;clearTimeout(sw);if(viewTimer)clearTimeout(viewTimer)};
 },[warmBody]);
 useEffect(()=>{const update=()=>setPageHidden(document.hidden);document.addEventListener("visibilitychange",update);return()=>document.removeEventListener("visibilitychange",update)},[]);
 // A short, idle sample can reduce decorative workload without modifying saved settings.
 useEffect(()=>{if(!settingsReady||opening||w.effects.performancePolicy!=="auto"||device.slowFrames||document.hidden)return;let frame=0,last=0,n=0,slow=0;
 const sample=(now:number)=>{if(last&&now-last>34)slow++;last=now;if(++n<18)frame=requestAnimationFrame(sample);else if(slow>=6)setDevice(d=>({...d,slowFrames:true}))};
 const t=setTimeout(()=>{frame=requestAnimationFrame(sample)},800);return()=>{clearTimeout(t);cancelAnimationFrame(frame)}
 },[settingsReady,opening,w.effects.performancePolicy,device.slowFrames]);
 const finish=useCallback(()=>{if(openingTimer.current)clearTimeout(openingTimer.current);setOpened(true);window.scrollTo(0,0)},[]);
 const startCss=useCallback(()=>{setWebgl(false);setCssOpening(true);if(openingTimer.current)clearTimeout(openingTimer.current);openingTimer.current=setTimeout(finish,w.effects.openingDuration*1000*(1-gestureProgress.current))},[finish,w.effects.openingDuration]);
 function openInvitation(progress=0){
  if(interaction.current||opened||invite.loading||!settingsReady||settingsError)return;
  interaction.current=true;gestureProgress.current=progress;setOpeningProgress(progress);setQuickOpen(false);setOpening(true);if(w.analytics)void trackGuest(w,"open");
  let muted=false;try{muted=localStorage.getItem("qu-music")==="off"}catch{}
  if(!muted&&w.effects.musicAutoplay&&audio.current?.paused)void toggleMusic();
  requestAnimationFrame(()=>{void warmBody().then(m=>setBody(()=>m.default)).catch(()=>{setBodyError(true);setWebgl(false);setCssOpening(false);setOpening(false);interaction.current=false;if(openingTimer.current)clearTimeout(openingTimer.current)})});
  if(reduced||matchMedia("(prefers-reduced-motion: reduce)").matches||w.effects.opening==="instant"||w.effects.coverStyle==="direct"){finish();return}
  if(progress>0||invitationEngine(runtime.effects,device)==="css"){startCss();return}
  setWebgl(true);
  // Guaranteed escape even if context creation or imports stall.
  openingTimer.current=setTimeout(finish,w.effects.openingDuration*1000+7500);
 }
 useEffect(()=>{if(!settingsReady||opening)return;const t=setTimeout(()=>setDecorationReady(true),1000);return()=>clearTimeout(t)},[settingsReady,opening]);
 const closeQuick=useCallback(()=>setQuickOpen(false),[]);
 const changeQuick=useCallback((next:Settings)=>{if(!localMode)return;setW(next);setAfter(isClosed(next))},[localMode]);
 function showQuick(){if(!localMode||opening&&!coverGone)return;setQuickOpen(true);if(!Quick)void import("./QuickSettings").then(m=>setQuick(()=>m.default)).catch(()=>setQuickOpen(false))}
 function replay(){if(!localMode)return;if(openingTimer.current)clearTimeout(openingTimer.current);interaction.current=false;gestureProgress.current=0;setOpeningProgress(0);setOpened(false);setCoverGone(false);setOpening(false);setCssOpening(false);setWebgl(false);setBodyError(false);setHeroReady(false);setQuickOpen(false);window.scrollTo(0,0)}
 const mounted=Boolean(opened&&Body);
 const ready=mounted&&heroReady;
 useEffect(()=>{if(!mounted||heroReady)return;const t=setTimeout(()=>setHeroReady(true),1600);return()=>clearTimeout(t)},[mounted,heroReady]);
 useEffect(()=>{if(!ready)return;const t=setTimeout(()=>{setCoverGone(true);setWebgl(false);setCssOpening(false)},reduced?0:w.effects.handoffDuration*1000);return()=>clearTimeout(t)},[ready,w.effects.handoffDuration,reduced]);
 if(!settingsReady||settingsError)return <main className="wedding-bootstrap" data-boot="pending" aria-busy={!settingsError}><span className="bootstrap-mark">TU</span>{settingsError?<><p role="alert">Không tải được cấu hình thiệp cưới.</p><button className="bootstrap-retry" onClick={()=>location.reload()}>Thử tải lại</button></>:<span role="status">Đang chuẩn bị thiệp cưới</span>}</main>;
 const direct=w.effects.coverStyle==="direct"&&opening;
 const paper=paperCovers.some(s=>s===w.effects.coverStyle);
 return <div className={designClasses(w)} style={designStyle(w)} data-settings-ready="true" data-quality={runtime.effects.performancePolicy==="eco"||device.slowFrames?"eco":"balanced"}>
  <audio ref={audio} src={musicSrc||undefined} preload="none" loop onPlay={sound.onPlay} onPause={sound.onPause} onError={sound.onError}/>
  {!coverGone&&direct&&<div className={"wedding-bootstrap direct-bootstrap"+(ready?" cover-exit":"")} style={{"--handoff":w.effects.handoffDuration+"s"} as React.CSSProperties}><span className="bootstrap-mark">{w.monogram}</span>{bodyError?<><p role="alert">Chưa tải được nội dung.</p><button className="bootstrap-retry" onClick={()=>location.reload()}>Thử tải lại</button></>:<span role="status">Đang mở trang cưới</span>}</div>}
  {!coverGone&&!direct&&<div className={"intro-screen tu-intro entry-"+w.effects.coverStyle+(cssOpening?" intro-opening":"")+(ready?" cover-exit":"")+(opening?" opening-busy":"")} style={{"--open-time":w.effects.openingDuration+"s","--handoff":w.effects.handoffDuration+"s"} as React.CSSProperties} aria-hidden={ready||undefined}>
    <div className="intro-paper tu-paper">
      {decorationReady&&w.effects.introPetals&&!reduced&&<Petals effects={runtime.effects} paused={introPaused||opening||pageHidden}/>}
      <div className="intro-top"><SignatureMark w={w} small/><span className="eyebrow">THE WEDDING INVITATION</span></div>
      <div className="intro-inner" ><span className="eyebrow">{w.invitation.headline}</span><h1>{guest}</h1><p>{w.invitation.subtitle}</p>
        <CoutureCover w={runtime} progress={openingProgress} opening={cssOpening} onOpen={openInvitation} disabled={opening||invite.loading||!settingsReady||settingsError}/>
        <button className="button dark open-button" onClick={()=>openInvitation()} disabled={opening||invite.loading||!settingsReady||settingsError||bodyError}>{bodyError?"Chưa tải được nội dung":settingsError?"Chưa tải được thiệp":invite.loading||!settingsReady?"Đang kiểm tra thiệp...":paper?w.invitation.button:"Bắt đầu trải nghiệm"}<ArrowUpRight size={18}/></button>
        {(settingsError||bodyError)&&<button className="button outline" onClick={()=>location.reload()}>Thử tải lại</button>}<span className="music-hint"><Hand size={13}/> {!paper?"Chạm để bắt đầu":w.effects.coverStyle!=="envelope"?(w.effects.openingGesture==="tap"?"Chạm để mở thiệp":"Chạm hoặc kéo để mở thiệp"):w.effects.openingGesture==="tap"?"Chạm để mở thiệp":w.effects.openingGesture==="drag"?"Kéo dấu sáp lên để mở":"Chạm hoặc kéo dấu sáp lên"}</span>{invite.invalid&&!invite.loading&&<p className="invite-warning" role="status">Thiệp riêng không hợp lệ. Bạn vẫn có thể xem nội dung công khai.</p>}
      </div>
      {w.effects.introPetals&&w.effects.petals!=="none"&&!reduced&&<button className="intro-pause" aria-label={introPaused?"Tiếp tục hoa rơi":"Dừng hoa rơi"} onClick={()=>setIntroPaused(p=>!p)}>{introPaused?<Play size={14}/>:<Pause size={14}/>}</button>}<div className="intro-footer"><span>WITH LOVE, ALWAYS.</span><span>{w.dateLabel}</span></div>
      {cssOpening&&!ready&&<button className="css-skip" onClick={finish}>Bỏ qua hiệu ứng</button>}
      {webgl&&<OpeningPlayer w={runtime} onFinish={finish} onFallback={startCss}/>}
    </div>
  </div>}
  {Body&&opened&&<div inert={!ready} aria-hidden={!ready||undefined}><Body revealed={ready} onHeroReady={markHeroReady} w={runtime} guest={guest} invite={invite} after={after} reduced={reduced} playing={playing} audioError={audioError} toggleMusic={toggleMusic}/></div>}
  {(!opening||coverGone)&&<button className={"couture-music"+(playing?" is-playing":"")} onClick={toggleMusic} aria-label={playing?"Tắt nhạc nền":"Bật nhạc nền"} aria-pressed={playing} title={audioError?"Chưa phát được nhạc — thử lại":playing?"Tạm dừng nhạc":"Phát nhạc nền"}><span className="music-jewel"><Music2 size={22}/></span><span className="music-state">{audioError?<VolumeX size={13}/>:playing?<Pause size={13}/>:<Play size={13}/>}</span></button>}
  {localMode&&(!opening||coverGone)&&<button className={"quick-trigger"+(coverGone?" quick-trigger-opened":"")} aria-label="Tinh chỉnh giao diện" aria-expanded={quickOpen} title="Tinh chỉnh giao diện (Local)" onClick={quickOpen?closeQuick:showQuick}><Settings2 size={21}/></button>}
  {localMode&&quickOpen&&Quick&&<Quick w={w} onChange={changeQuick} onClose={closeQuick} onReplay={replay} playing={playing} onMusic={toggleMusic}/>}
 </div>
}
