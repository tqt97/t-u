"use client";
import {useEffect,useMemo,useState,useCallback} from "react";
import {StudioImage as Image} from "./StudioSupport";
import type {Settings} from "@/lib/studio";
import {useMediaSource} from "./useMediaSource";
type Reel={slots:[number,number];active:0|1;fading:boolean;ready:[number,number];failed:number[]};
/** Slot-specific decode state and serialized transitions. Never recycle the outgoing frame mid-fade. */
export function CinematicHero({w,paused,reduced,visible,onReady}:{w:Settings;paused:boolean;reduced:boolean;visible:boolean;onReady?:()=>void}){
 const shots=useMemo(()=>[w.hero,...(w.cinemaShots.length?w.cinemaShots:w.gallery.map(g=>g.src)),w.closingPhoto].filter((x,i,a)=>a.indexOf(x)===i).slice(0,9),[w.hero,w.cinemaShots,w.gallery,w.closingPhoto]);
 const [reel,setReel]=useState<Reel>({slots:[0,1],active:0,fading:false,ready:[-1,-1],failed:[]});
 const [videoError,setVideoError]=useState(false);
 const [hidden,setHidden]=useState(false);
 const src=useMediaSource(w.film.src),poster=useMediaSource(w.film.poster);
 const minimal=w.effects.motionProfile==="minimal";
 const film=w.effects.hero==="film"&&w.film.enabled&&!reduced&&!videoError;
 const cinematic=w.effects.hero==="cinematic"&&!reduced&&!minimal&&shots.length>1;
 const running=visible&&!paused&&!reduced&&!hidden;
 const nextSlot=reel.active===0?1:0;
 const nextIndex=reel.slots[nextSlot],currentIndex=reel.slots[reel.active];
 useEffect(()=>{const f=()=>setHidden(document.hidden);document.addEventListener("visibilitychange",f);return()=>document.removeEventListener("visibilitychange",f)},[]);
 const mark=useCallback((slot:0|1,index:number)=>{
  if(index===0)onReady?.();
  setReel(old=>{if(old.slots[slot]!==index||old.ready[slot]===index)return old;const ready:[number,number]=[...old.ready];ready[slot]=index;return {...old,ready}})
 },[onReady]);
 const error=useCallback((i:number)=>{
  if(i===0)onReady?.();
  setReel(old=>old.failed.includes(i)?old:{...old,failed:[...old.failed,i]})
 },[onReady]);
 useEffect(()=>{
  if(!cinematic||!running)return;
  const next=(index:number,failed:number[],exclude:number)=>{for(let step=1;step<=shots.length;step++){const n=(index+step)%shots.length;if(n!==exclude&&!failed.includes(n))return n}return exclude};
  if(reel.fading){
   const timer=setTimeout(()=>setReel(old=>{const inactive=old.active===0?1:0;const slots:[number,number]=[...old.slots],ready:[number,number]=[...old.ready];slots[inactive]=next(old.slots[old.active],old.failed,old.slots[old.active]);ready[inactive]=-1;return {...old,slots,ready,fading:false}}),w.effects.heroTransition*1000+80);
   return()=>clearTimeout(timer)
  }
  if(reel.failed.includes(nextIndex)){
   const timer=setTimeout(()=>setReel(old=>{const slots:[number,number]=[...old.slots],ready:[number,number]=[...old.ready];slots[nextSlot]=next(nextIndex,old.failed,currentIndex);ready[nextSlot]=-1;return {...old,slots,ready}}),0);
   return()=>clearTimeout(timer)
  }
  if(nextIndex===currentIndex||reel.ready[nextSlot]!==nextIndex||!(reel.ready[reel.active]===currentIndex||reel.failed.includes(currentIndex)))return;
  const timer=setTimeout(()=>setReel(old=>({...old,active:nextSlot,fading:true})),reel.failed.includes(currentIndex)?0:w.effects.shotDuration*1000);
  return()=>clearTimeout(timer);
 },[cinematic,running,reel,nextSlot,nextIndex,currentIndex,shots.length,w.effects.shotDuration,w.effects.heroTransition]);
 const intensity=w.effects.heroIntensity/100*(w.effects.motionProfile==="refined"?.65:1);
 const style={"--shot-duration":(w.effects.shotDuration+w.effects.heroTransition)+"s","--crossfade":w.effects.heroTransition+"s","--cam-scale":1.025+intensity,"--cam-drift":Math.min(2.1,intensity*15)+"%","--hero-vignette":w.effects.heroVignette/100} as React.CSSProperties;
 const motion=w.effects.heroMotion;
 return <div className={"cinema-stage grade-"+w.effects.heroGrading+(w.effects.heroLetterbox?" cinema-letterbox":"")+(!running?" paused":"")} style={style} aria-hidden="true">
  {!cinematic&&<Image src={shots[0]} alt="" fill sizes="100vw" priority className="cinema-base object-cover" onLoad={e=>{void e.currentTarget.decode().catch(()=>{}).then(()=>onReady?.())}} onError={()=>onReady?.()}/>}
  {cinematic&&reel.slots.map((i,slot)=><div key={slot} className={"cinema-shot shot-"+(i%4)+" motion-"+motion+(reel.active===slot?" current"+(reel.fading?" fading":""):reel.fading?" outgoing":"")} style={{zIndex:reel.active===slot?2:1}}>
   <Image key={shots[i]} src={shots[i]} alt="" fill sizes="100vw" className="object-cover" loading="eager" fetchPriority={slot===reel.active?"high":"low"} onLoad={e=>{void e.currentTarget.decode().catch(()=>{}).then(()=>mark(slot as 0|1,i))}} onError={()=>error(i)}/>
  </div>)}
  {film&&src&&<Film src={src} poster={poster} running={running} onError={()=>setVideoError(true)}/>}
  <div className="cinema-vignette"/>
 </div>
}
function Film({src,poster,running,onError}:{src:string;poster:string;running:boolean;onError:()=>void}){
 const [node,setNode]=useState<HTMLVideoElement|null>(null);
 useEffect(()=>{if(!node)return;if(running)void node.play().catch(()=>{});else node.pause()},[node,running]);
 return <video ref={setNode} className="hero-film" poster={poster||undefined} src={src} muted loop playsInline preload="metadata" onError={onError}/>
}
