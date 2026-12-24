"use client";
import {useEffect,useMemo,useState,useCallback} from "react";
import {ChevronLeft,ChevronRight} from "lucide-react";
import {storyboardPlan,heroFocusStyle} from "@/lib/storyboard";
import {nextHealthyShot} from "@/lib/cinema-reel";
import {StudioImage as Image} from "./StudioSupport";
import type {Settings} from "@/lib/studio";
import {useMediaSource} from "./useMediaSource";
type Reel={slots:[number,number];active:0|1;fading:boolean;ready:[number,number];failed:number[];manual:boolean};
/** Slot-specific decode state and serialized transitions. Never recycle the outgoing frame mid-fade. */
export function CinematicHero({w,paused,reduced,visible,onReady}:{w:Settings;paused:boolean;reduced:boolean;visible:boolean;onReady?:()=>void}){
 const plan=useMemo(()=>storyboardPlan(w),[w]);
 const shots=plan.map(s=>s.src);
 const [reel,setReel]=useState<Reel>({slots:[0,1],active:0,fading:false,ready:[-1,-1],failed:[],manual:false});
 const [videoError,setVideoError]=useState(false);
 const [hidden,setHidden]=useState(false);
 const src=useMediaSource(w.film.src),poster=useMediaSource(w.film.poster);
 const minimal=w.effects.motionProfile==="minimal";
 const film=w.effects.hero==="film"&&w.film.enabled&&!reduced&&!videoError;
 const cinematic=w.effects.hero==="cinematic"&&!reduced&&!minimal&&shots.length>1;
 const running=visible&&!paused&&!reduced&&!hidden;
 const available=shots.length-reel.failed.length;

 const nextSlot=reel.active===0?1:0;
 const nextIndex=reel.slots[nextSlot],currentIndex=reel.slots[reel.active];
 const current=plan[currentIndex]??plan[0];
 const transitionShot=reel.fading?plan[nextIndex]??current:current;
 const transition=transitionShot.dissolve==="cut"?.12:transitionShot.transition;
 useEffect(()=>{const f=()=>setHidden(document.hidden);document.addEventListener("visibilitychange",f);return()=>document.removeEventListener("visibilitychange",f)},[]);
 const mark=useCallback((slot:0|1,index:number)=>{
  if(index===0)onReady?.();
  setReel(old=>{if(old.slots[slot]!==index||old.ready[slot]===index)return old;const ready:[number,number]=[...old.ready];ready[slot]=index;return {...old,ready}})
 },[onReady]);
 const error=useCallback((i:number)=>{
  if(i===0)onReady?.();
  setReel(old=>old.failed.includes(i)?old:{...old,failed:[...old.failed,i]})
 },[onReady]);
 function choose(direction:1|-1){
  if(!cinematic||reel.fading||reel.manual||available<2)return;
  const target=nextHealthyShot(shots.length,currentIndex,reel.failed,direction);
  if(target===null)return;
  setReel(old=>{const slots:[number,number]=[...old.slots],ready:[number,number]=[...old.ready];if(slots[nextSlot]!==target){slots[nextSlot]=target;ready[nextSlot]=-1}return {...old,slots,ready,manual:true}});
 }
 useEffect(()=>{
  if(!cinematic)return;
  if(reel.fading){
   const timer=setTimeout(()=>setReel(old=>{const inactive=old.active===0?1:0;const slots:[number,number]=[...old.slots],ready:[number,number]=[...old.ready];const next=nextHealthyShot(shots.length,old.slots[old.active],old.failed,1);slots[inactive]=next??old.slots[old.active];ready[inactive]=-1;return {...old,slots,ready,fading:false,manual:false}}),transition*1000+80);
   return()=>clearTimeout(timer)
  }
  if(reel.failed.includes(nextIndex)){
   const next=nextHealthyShot(shots.length,currentIndex,reel.failed,1);
   if(next===null||next===nextIndex)return;
   const timer=setTimeout(()=>setReel(old=>{const slots:[number,number]=[...old.slots],ready:[number,number]=[...old.ready];slots[nextSlot]=next;ready[nextSlot]=-1;return {...old,slots,ready,manual:false}}),0);
   return()=>clearTimeout(timer)
  }
  if(!running&&!reel.manual||hidden||!visible)return;
  if(!w.effects.directorLoop&&!reel.manual&&currentIndex===shots.length-1)return;
  if(nextIndex===currentIndex||reel.ready[nextSlot]!==nextIndex||!(reel.ready[reel.active]===currentIndex||reel.failed.includes(currentIndex)))return;
  const timer=setTimeout(()=>setReel(old=>({...old,active:nextSlot,fading:true})),reel.manual||reel.failed.includes(currentIndex)?0:current.duration*1000);
  return()=>clearTimeout(timer);
 },[cinematic,running,hidden,visible,reel,nextSlot,nextIndex,currentIndex,shots.length,current.duration,transition,w.effects.directorLoop]);
 const intensity=w.effects.heroIntensity/100*(w.effects.motionProfile==="refined"?.65:1);
 const style={"--shot-duration":(current.duration+transition)+"s","--crossfade":transition+"s","--cam-scale":1.025+intensity,"--cam-drift":Math.min(2.1,intensity*15)+"%","--hero-vignette":w.effects.heroVignette/100,"--hero-focus":heroFocusStyle(cinematic?current.focus:w.effects.heroFocus)} as React.CSSProperties;

 return <><div className={"cinema-stage dissolve-"+transitionShot.dissolve+" grade-"+w.effects.heroGrading+(w.effects.heroLetterbox?" cinema-letterbox":"")+(!running?" paused":"")} style={style} aria-hidden="true">
  {!cinematic&&<Image src={w.hero} alt="" fill sizes="100vw" priority className="cinema-base object-cover" onLoad={e=>{void e.currentTarget.decode().catch(()=>{}).then(()=>onReady?.())}} onError={()=>onReady?.()}/>}
  {cinematic&&reel.slots.map((i,slot)=><div key={slot} className={"cinema-shot shot-"+(i%4)+" motion-"+(plan[i]?.motion??w.effects.heroMotion)+(reel.active===slot?" current"+(reel.fading?" fading":""):reel.fading?" outgoing":"")} style={{zIndex:reel.active===slot?2:1,"--hero-focus":heroFocusStyle(plan[i]?.focus??w.effects.heroFocus),"--shot-duration":((plan[i]?.duration??w.effects.shotDuration)+(plan[i]?.transition??w.effects.heroTransition))+"s","--cam-scale":1.025+intensity,"--cam-drift":Math.min(2.1,intensity*15)+"%"} as React.CSSProperties}>
   {(slot===reel.active||reel.ready[reel.active]===currentIndex||reel.failed.includes(currentIndex)||reel.fading)&&<Image key={shots[i]} src={shots[i]} alt="" fill sizes="100vw" className="object-cover" loading="eager" fetchPriority={slot===reel.active?"high":"low"} onLoad={e=>{void e.currentTarget.decode().catch(()=>{}).then(()=>mark(slot as 0|1,i))}} onError={()=>error(i)}/> }
  </div>)}
  {film&&src&&<Film src={src} poster={poster} running={running} onError={()=>setVideoError(true)}/>}
  <div className="cinema-vignette"/>
 </div>{cinematic&&w.effects.heroControls&&available>1&&<div className="cinema-reel-controls" role="group" aria-label="Điều khiển góc quay"><button type="button" aria-label="Ảnh Hero trước" disabled={reel.fading||reel.manual} onClick={()=>choose(-1)}><ChevronLeft size={17}/></button><span aria-live="polite">{String(currentIndex+1).padStart(2,"0")} / {String(shots.length).padStart(2,"0")}</span><button type="button" aria-label="Ảnh Hero tiếp" disabled={reel.fading||reel.manual} onClick={()=>choose(1)}><ChevronRight size={17}/></button></div>}</>
}
function Film({src,poster,running,onError}:{src:string;poster:string;running:boolean;onError:()=>void}){
 const [node,setNode]=useState<HTMLVideoElement|null>(null);
 useEffect(()=>{if(!node)return;if(running)void node.play().catch(()=>{});else node.pause()},[node,running]);
 return <video ref={setNode} className="hero-film" poster={poster||undefined} src={src} muted loop playsInline preload="metadata" onError={onError}/>
}
