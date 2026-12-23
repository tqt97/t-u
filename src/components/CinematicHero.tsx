"use client";
import {useEffect,useMemo,useState} from "react";
import {StudioImage as Image} from "./StudioSupport";
import type {Settings} from "@/lib/studio";
import {useMediaSource} from "./useMediaSource";

/** Two-buffer slideshow. Never replace the visible frame until its successor is decoded. */
export function CinematicHero({w,paused,reduced,visible}:{w:Settings;paused:boolean;reduced:boolean;visible:boolean}){
 const shots=useMemo(()=>[w.hero,...(w.cinemaShots.length?w.cinemaShots:w.gallery.map(g=>g.src)),w.closingPhoto].filter((x,i,a)=>a.indexOf(x)===i).slice(0,9),[w.hero,w.cinemaShots,w.gallery,w.closingPhoto]);
 const [slots,setSlots]=useState<[number,number]>([0,1]);
 const [active,setActive]=useState<0|1>(0);
 const [fading,setFading]=useState(false);
 const [loaded,setLoaded]=useState<Record<number,boolean>>({});
 const [failed,setFailed]=useState<number[]>([]);
 const [videoError,setVideoError]=useState(false);
 const [hidden,setHidden]=useState(false);
 const src=useMediaSource(w.film.src),poster=useMediaSource(w.film.poster);
 const film=w.effects.hero==="film"&&w.film.enabled&&!reduced&&!videoError;
 const cinematic=w.effects.hero==="cinematic"&&!reduced&&shots.length>1;
 const running=visible&&!paused&&!reduced&&!hidden;
 const nextSlot=active===0?1:0;
 const nextIndex=slots[nextSlot];
 const currentIndex=slots[active];
 useEffect(()=>{const f=()=>setHidden(document.hidden);document.addEventListener("visibilitychange",f);return()=>document.removeEventListener("visibilitychange",f)},[]);
 useEffect(()=>{
  if(!cinematic||!running||(!loaded[currentIndex]&&!failed.includes(currentIndex))||!loaded[nextIndex]||nextIndex===currentIndex||failed.includes(nextIndex))return;
  const timer=setTimeout(()=>{setFading(true);setActive(nextSlot)},failed.includes(currentIndex)?0:w.effects.shotDuration*1000);
  return()=>clearTimeout(timer)
 },[cinematic,running,loaded,currentIndex,nextIndex,nextSlot,w.effects.shotDuration,failed]);
 useEffect(()=>{
  if(!cinematic||shots.length<2||(fading&&!running))return;
  // Keep outgoing slot mounted for the entire crossfade, then preload exactly one successor.
  const timer=setTimeout(()=>{
   setFading(false);setSlots(old=>{let n=(old[active]+1)%shots.length;for(let i=0;i<shots.length&&failed.includes(n);i++)n=(n+1)%shots.length;if(n===old[active])return old;const copy:[number,number]=[...old];copy[active===0?1:0]=n;return copy});
  },w.effects.heroTransition*1000+100);
  return()=>clearTimeout(timer);
 },[active,cinematic,shots.length,w.effects.heroTransition,failed,fading,running]);
 const mark=(i:number)=>setLoaded(old=>old[i]?old:{...old,[i]:true});
 const error=(i:number)=>setFailed(old=>old.includes(i)?old:[...old,i]);
 const intensity=w.effects.heroIntensity/100;
 const style={"--shot-duration":w.effects.shotDuration+"s","--crossfade":w.effects.heroTransition+"s","--cam-scale":1.025+intensity,"--cam-drift":Math.min(2.5,intensity*18)+"%","--hero-vignette":w.effects.heroVignette/100} as React.CSSProperties;
 const motion=w.effects.heroMotion;
 return <div className={"cinema-stage grade-"+w.effects.heroGrading+(w.effects.heroLetterbox?" cinema-letterbox":"")+(!running?" paused":"")} style={style} aria-hidden="true">
  {!cinematic&&<Image src={shots[0]} alt="" fill sizes="100vw" priority className="cinema-base object-cover"/>}
  {cinematic&&slots.map((i,slot)=><div key={slot} className={"cinema-shot shot-"+(i%4)+" motion-"+motion+(active===slot?" current"+(fading?" fading":""):fading?" outgoing":"")} style={{zIndex:active===slot?2:1}}>
   <Image key={shots[i]} src={shots[i]} alt="" fill sizes="100vw" className="object-cover" loading="eager" onLoad={e=>{const img=e.currentTarget;void img.decode().catch(()=>{}).then(()=>mark(i))}} onError={()=>error(i)}/>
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
