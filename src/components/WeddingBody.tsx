"use client";
import {StudioImage as Image,PhotoWall} from "./StudioSupport";
import {SignatureMark} from "./SignatureMark";
import {Petals} from "./InvitationScene";
import {CinematicHero} from "./CinematicHero";
import {useCallback,useEffect,useRef,useState} from "react";
import {ArrowDown,ArrowUpRight,CalendarDays,ChevronLeft,ChevronRight,MapPin,Pause,Play,X,Heart} from "lucide-react";
import dynamic from "next/dynamic";
import type {Settings} from "@/lib/studio";
import {calendarUrl,countdown} from "@/lib/wedding";
const GuestForms=dynamic(()=>import("./GuestForms").then(m=>m.GuestForms));
const WeddingGift=dynamic(()=>import("./WeddingGift"));
const sections=[["couple","Cô dâu & Chú rể"],["story","Chuyện chúng mình"],["date","Ngày trọng đại"],["ceremony","Hôn lễ"],["gallery","Album"],["rsvp","Lời mời"]];
function SectionTitle({eyebrow,title,description}:{eyebrow:string;title:string;description?:string}){
 return <header data-reveal className="section-title"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{description&&<p>{description}</p>}<div className="ornament"><i/><Heart size={12}/><i/></div></header>;
}
function Countdown({w}:{w:Settings}){
 const [now,setNow]=useState<number|null>(null);
 useEffect(()=>{const t=setInterval(()=>setNow(Date.now()),1000);const first=setTimeout(()=>setNow(Date.now()),0);return()=>{clearInterval(t);clearTimeout(first)}},[]);
 const time=now===null?null:countdown(w.date,now);
 return <div className="countdown">{[["days","Ngày"],["hours","Giờ"],["minutes","Phút"],["seconds","Giây"]].map(([key,label])=><div key={key}><strong>{time?String(time[key as keyof typeof time]).padStart(2,"0"):"–"}</strong><span>{label}</span></div>)}</div>;
}
function Calendar({w}:{w:Settings}){
 const dt=new Date(w.date);
 const parts=new Intl.DateTimeFormat("en-CA",{timeZone:w.timezone,year:"numeric",month:"numeric",day:"numeric"}).formatToParts(dt);
 const get=(type:string)=>Number(parts.find(p=>p.type===type)?.value);
 const year=get("year"),month=get("month"),day=get("day");
 const offset=(new Date(Date.UTC(year,month-1,1)).getUTCDay()+6)%7;
 const length=new Date(Date.UTC(year,month,0)).getUTCDate();
 return <div className="calendar"><h3>Tháng {month} / {year}</h3><div className="calendar-grid">{["T2","T3","T4","T5","T6","T7","CN"].map(d=><span className="weekday" key={d}>{d}</span>)}{Array.from({length:offset},(_,i)=><span key={"empty"+i}/>)}{Array.from({length},(_,i)=><span key={i} className={i+1===day?"wedding-day":""} aria-label={i+1===day?"Ngày cưới "+day:undefined}>{i+1}</span>)}</div></div>;
}
export type GuestInvitation={token?:string;maxGuests:number;invalid:boolean;loading:boolean};
export interface WeddingBodyProps{revealed?:boolean;onHeroReady?:()=>void;w:Settings;guest:string;invite:GuestInvitation;after:boolean;reduced:boolean;playing:boolean;audioError:boolean;toggleMusic:()=>void}
export default function WeddingBody({revealed=true,onHeroReady,w,guest,invite,after,reduced,audioError}:WeddingBodyProps){
 const [photoIndex,setPhoto]=useState(0);
 const photo=photoIndex%w.gallery.length;
 const [albumOpen,setAlbumOpen]=useState(false);
 const [heroVisible,setHeroVisible]=useState(true);
 const [motionPaused,setMotionPaused]=useState(false);
 const touch=useRef<number|null>(null);
 const heroRef=useRef<HTMLElement>(null);
 const main=useRef<HTMLElement>(null);
 const dialog=useRef<HTMLDialogElement>(null);
 useEffect(()=>{if(revealed)document.getElementById("hero-title")?.focus({preventScroll:true})},[revealed]);
 useEffect(()=>{
  if(!heroRef.current)return;
  const observer=new IntersectionObserver(([entry])=>setHeroVisible(entry.isIntersecting),{threshold:.1});
  observer.observe(heroRef.current);return()=>observer.disconnect();
 },[]);
 useEffect(()=>{
  if(reduced||!revealed)return;
  let cancelled=false;let cleanup:()=>void=()=>{};
  // No scroll-triggered hero transform, no video + photo animation contention.
  if(w.effects.scrollReveal){
   if(cancelled)return;
   const observer=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){observer.unobserve(entry.target);entry.target.classList.add("is-revealed")}},{threshold:.12});
   main.current?.querySelectorAll("[data-reveal]").forEach(el=>observer.observe(el));
   cleanup=()=>observer.disconnect();
  }
  let destroyLenis:()=>void=()=>{};
  if(w.effects.smoothScroll&&matchMedia("(pointer:fine)").matches)void import("lenis").then(({default:Lenis})=>{if(cancelled)return;const lenis=new Lenis({autoRaf:true,anchors:true});destroyLenis=()=>lenis.destroy()});
  return()=>{cancelled=true;cleanup();destroyLenis()};
 },[reduced,revealed,w.effects.scrollReveal,w.effects.smoothScroll]);
 const movePhoto=useCallback((delta:number)=>setPhoto(p=>(p+delta+w.gallery.length)%w.gallery.length),[w.gallery.length]);
 function openPhoto(index:number){setPhoto(index);setAlbumOpen(true);dialog.current?.showModal();}
 useEffect(()=>{const handler=(e:KeyboardEvent)=>{if(!dialog.current?.open)return;if(e.key==="ArrowRight")movePhoto(1);if(e.key==="ArrowLeft")movePhoto(-1)};window.addEventListener("keydown",handler);return()=>window.removeEventListener("keydown",handler)},[movePhoto]);
 return <>
  <main ref={main}>
    <section className="hero" id="home" ref={heroRef}>
      <CinematicHero key={JSON.stringify([w.hero,w.cinemaShots,w.gallery.map(g=>g.src),w.closingPhoto,w.film.src,w.effects.hero,w.effects.motionProfile,w.effects.storyboard.map(s=>s.sourceIndex)])} onReady={onHeroReady} w={w} paused={motionPaused||!revealed} reduced={reduced} visible={heroVisible}/>
      <div className="hero-shade"/>{w.effects.heroPetals&&!reduced&&<Petals effects={w.effects} paused={motionPaused||!heroVisible||!revealed}/>}<nav className="hero-nav"><a href="#home" aria-label="Trang đầu"><SignatureMark w={w} small/></a><div>{sections.map(([id,name])=><a href={"#"+id} key={id}>{name}</a>)}</div><a href="#rsvp" className="nav-rsvp">RSVP <ArrowUpRight size={13}/></a></nav>
      <div className={"hero-copy"+(!w.effects.heroEntrance||reduced||!revealed?" no-entrance":"")}><span className="eyebrow">THE WEDDING OF</span><h1 tabIndex={-1} id="hero-title">{w.groom}<span>&amp;</span>{w.bride}</h1><div className="hero-line"/><p>{w.dateLabel}</p><span className="hero-tagline">The beginning of our forever.</span><a href="#couple" className="scroll-link" aria-label="Cuộn xuống"><ArrowDown size={21}/></a></div>
      {!reduced&&(w.effects.hero!=="still"||w.effects.heroPetals)&&<button className="motion-toggle" onClick={()=>setMotionPaused(p=>!p)} aria-pressed={motionPaused}>{motionPaused?<Play size={15}/>:<Pause size={15}/>} {motionPaused?"Tiếp tục hiệu ứng":"Dừng hiệu ứng"}</button>}
      {w.demo&&<span className="hero-demo">Ảnh, video &amp; thông tin minh họa</span>}{after&&<a className="thank-you-link button light" href="/thank-you">Lời cảm ơn <Heart size={15}/></a>}
    </section>
    <section className="section couple-section" id="couple">
      <SectionTitle eyebrow="THE TWO OF US" title="Gặp nhau là duyên phận" description="Và yêu nhau là lựa chọn đẹp nhất của chúng mình."/>
      <div className="couple-grid">
       <article data-reveal><div className="portrait"><Image src={w.groomPhoto} alt="Chân dung mẫu chú rể" fill sizes="(max-width:760px) 85vw, 35vw" className="object-cover"/></div><span className="eyebrow">THE GROOM</span><h3>{w.groom}</h3><p>Chú rể</p></article>
       <div className="couple-amp">&amp;</div>
       <article data-reveal><div className="portrait"><Image src={w.bridePhoto} alt="Chân dung mẫu cô dâu" fill sizes="(max-width:760px) 85vw, 35vw" className="object-cover"/></div><span className="eyebrow">THE BRIDE</span><h3>{w.bride}</h3><p>Cô dâu</p></article>
      </div>
    </section>
    <section className="story-section" id="story"><div className="story-image"><Image src={w.closingPhoto} alt="Cặp đôi mẫu đi dạo trong vườn" fill sizes="(max-width:760px) 100vw, 45vw" className="object-cover"/></div><div className="story-content"><SectionTitle eyebrow="OUR LOVE STORY" title="Một chuyện tình, một đời thương"/><div className="timeline">{w.story.map(item=><article data-reveal key={item.date}><span>{item.date}</span><h3>{item.title}</h3><p>{item.description}</p></article>)}</div></div></section>
    <section className="section date-section" id="date"><SectionTitle eyebrow="SAVE THE DATE" title="Ngày mình về chung một nhà"/><div className="save-date" data-reveal><div><div className="display-date">{w.dateLabel}</div><p className="date-sub">Cùng đếm ngược đến ngày hạnh phúc</p><Countdown w={w}/><a className="button outline" target="_blank" rel="noopener noreferrer" href={calendarUrl("Lễ cưới "+w.groom+" & "+w.bride,w.events[1].start,w.events[1].end,w.events[1].venue)}><CalendarDays size={16}/> Lưu vào lịch</a></div><Calendar w={w}/></div></section>
    <section className={"section ceremony-section ceremony-"+w.effects.ceremonyStyle} id="ceremony">
      <SectionTitle eyebrow="THE CEREMONY" title="Trân trọng kính mời" description="Sự hiện diện của bạn là niềm hạnh phúc của chúng mình."/>
      <div className="stationery-collection"><div className="event-grid ceremony-suite-grid">{w.events.map((event,i)=><article className={"event-card paper-event paper-event-"+i} data-reveal key={event.title}>
        <div className="stationery-heading"><SignatureMark w={w} small/><span className="eyebrow">{w.groom} &amp; {w.bride}</span></div>
        <div className="stationery-rule"><span>✦</span></div>
        <h3>{event.title}</h3><p className="event-date">{event.date}</p>
        <div className="event-time">{event.time}</div>
        <div className="stationery-rule lower-rule"><span>✦</span></div>
        <MapPin size={19}/><strong>{event.venue}</strong><p className="event-address">{event.address}</p>
        {event.mapQuery?<a className="button outline" href={"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(event.mapQuery)} target="_blank" rel="noopener noreferrer">Chỉ đường <ArrowUpRight size={16}/></a>:<span className="event-pending">Chỉ đường — cập nhật sau</span>}
      </article>)}</div>{w.effects.ceremonyStyle==="suite"&&<aside className="stationery-rsvp-slip"><SignatureMark w={w} small/><div className="slip-copy"><strong>Thay lời hồi đáp</strong><small>Xin vui lòng xác nhận để chúng mình chuẩn bị đón tiếp chu đáo.</small></div><a className="button outline" href="#rsvp">Xác nhận tham dự <ArrowUpRight size={15}/></a></aside>}</div>{w.demo&&<p className="demo-note">{w.note}</p>}
    </section>
    <section className="section gallery-section" id="gallery"><SectionTitle eyebrow="CAPTURED MOMENTS" title="Những khoảnh khắc của chúng mình" description="Một chút ký ức, một chút yêu thương."/><div className="gallery-grid">{w.gallery.map((p,i)=><button data-reveal key={i} className={"gallery-photo gallery-"+i} onClick={()=>openPhoto(i)} aria-label={"Xem "+p.alt}><Image src={p.src} alt={p.alt} fill sizes="(max-width:760px) 50vw, 45vw" className="object-cover"/><span><ArrowUpRight size={18}/></span></button>)}</div></section>
    <section className="section rsvp-section" id="rsvp"><SectionTitle eyebrow="BE OUR GUEST" title="Hẹn gặp bạn ngày vui" description="Cảm ơn vì đã dành thời gian và tình yêu cho chúng mình."/><GuestForms guest={guest} token={invite.token} maxGuests={invite.maxGuests} invalid={invite.invalid} closed={after}/></section>
    <WeddingGift wedding={w}/>{w.photoWall&&<PhotoWall token={invite.token}/>}
    <section className="closing"><Image src={w.closingPhoto} alt="Ảnh mẫu cặp đôi đi về phía ánh nắng" fill sizes="100vw" className="object-cover"/><div className="closing-shade"/><div className="closing-copy" data-reveal><span className="eyebrow">FOREVER STARTS HERE</span><SignatureMark w={w} small/><h2>Cảm ơn bạn!</h2><p>Vì đã là một phần trong câu chuyện của chúng mình.</p><h3>{w.groom} &amp; {w.bride}</h3><a className="button light" href="#home">Về đầu trang <ArrowUpRight size={16}/></a></div></section>
    <footer><SignatureMark w={w} small/><span>{w.groom.toUpperCase()} &amp; {w.bride.toUpperCase()}</span><span>Made with love · {w.dateLabel}</span>{after&&<a href="/thank-you">Trang cảm ơn</a>}</footer>
    {audioError&&<div className="audio-notice" role="status">Chưa phát được nhạc. Hãy thử bật lại.</div>}
  </main>
  <dialog ref={dialog} onClose={()=>setAlbumOpen(false)} className="lightbox" onClick={e=>{if(e.target===e.currentTarget)dialog.current?.close()}}><div className="lightbox-inner" onTouchStart={e=>{touch.current=e.touches[0].clientX}} onTouchEnd={e=>{if(touch.current!==null){const delta=e.changedTouches[0].clientX-touch.current;if(Math.abs(delta)>45)movePhoto(delta<0?1:-1);touch.current=null}}}><button className="lightbox-close" aria-label="Đóng album" onClick={()=>dialog.current?.close()}><X/></button><button className="lightbox-prev" aria-label="Ảnh trước" onClick={()=>movePhoto(-1)}><ChevronLeft/></button>{albumOpen&&<Image src={w.gallery[photo].src} alt={w.gallery[photo].alt} fill sizes="90vw" className="object-contain"/>}<button className="lightbox-next" aria-label="Ảnh sau" onClick={()=>movePhoto(1)}><ChevronRight/></button><span className="photo-index">{photo+1} / {w.gallery.length}</span><div className="lightbox-thumbs">{albumOpen&&w.gallery.map((p,i)=><button className={i===photo?"active":""} key={i} aria-label={"Chọn ảnh "+(i+1)} aria-pressed={i===photo} onClick={()=>setPhoto(i)}><Image src={p.src} alt="" fill sizes="64px" className="object-cover"/></button>)}</div></div></dialog>

 </>;
}
