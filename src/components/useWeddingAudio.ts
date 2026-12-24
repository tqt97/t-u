"use client";
import {useCallback,useEffect,useRef,useState} from "react";
import {useMediaSource} from "./useMediaSource";
import type {Settings} from "@/lib/studio";

/** Start from a user gesture, fade without AudioContext or extra audio assets. */
export function useWeddingAudio(w:Settings){
 const audio=useRef<HTMLAudioElement>(null);
 const src=useMediaSource(w.music.src);
 const [playingSource,setPlayingSource]=useState<string|null>(null),[error,setError]=useState(false);
 const frame=useRef(0),generation=useRef(0),intent=useRef(false);
 const stopFade=useCallback(()=>cancelAnimationFrame(frame.current),[]);
 const fade=useCallback((a:HTMLAudioElement,to:number,done?:()=>void)=>{
  stopFade();const from=a.volume,start=performance.now(),length=w.effects.audioFade*1000;
  if(length===0||document.hidden){a.volume=to;done?.();return}
  const tick=(now:number)=>{const p=Math.min(1,(now-start)/length);a.volume=Math.max(0,Math.min(1,from+(to-from)*p));if(p<1)frame.current=requestAnimationFrame(tick);else done?.()};
  frame.current=requestAnimationFrame(tick);
 },[stopFade,w.effects.audioFade]);
 // A different track must never inherit a stale play promise.
 useEffect(()=>{generation.current++;intent.current=false;stopFade();audio.current?.pause();const t=setTimeout(()=>setError(false),0);return()=>{clearTimeout(t);stopFade()}},[src,stopFade]);
 useEffect(()=>{if(audio.current&&intent.current)fade(audio.current,w.effects.musicVolume)},[fade,w.effects.musicVolume]);
 const toggle=useCallback(async()=>{
  const a=audio.current;if(!a||!src){setError(true);return}
  const id=++generation.current;
  stopFade();
  if(intent.current){intent.current=false;fade(a,0,()=>{if(id===generation.current)a.pause()});try{localStorage.setItem("qu-music","off")}catch{};return}
  intent.current=true;a.volume=w.effects.audioFade>0?0:w.effects.musicVolume;
  try{await a.play();if(id!==generation.current)return;setError(false);fade(a,w.effects.musicVolume);try{localStorage.setItem("qu-music","on")}catch{}}
  catch{if(id===generation.current){intent.current=false;setError(true)}}
 },[src,stopFade,fade,w.effects.audioFade,w.effects.musicVolume]);
 return {audio,src,playing:Boolean(src&&playingSource===src),error,toggle,onPlay:()=>setPlayingSource(src),onPause:()=>setPlayingSource(null),onError:()=>{intent.current=false;setPlayingSource(null);setError(true)}};
}
