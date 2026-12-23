"use client";
import {useEffect,useRef,useState,type ComponentType} from "react";
import type {Settings} from "@/lib/studio";
import type {WebGLInvitationProps} from "./WebGLInvitation";

/** Mount only on an explicit opening gesture; a slow/failed GPU must never block the invitation. */
export default function OpeningPlayer({w,onFinish,onFallback}:{w:Settings;onFinish:()=>void;onFallback:()=>void}){
 const [Player,setPlayer]=useState<ComponentType<WebGLInvitationProps>|null>(null);
 const callback=useRef({onFinish,onFallback});
 useEffect(()=>{callback.current={onFinish,onFallback}},[onFinish,onFallback]);
 useEffect(()=>{
  let active=true;
  const fallback=()=>{if(active){active=false;callback.current.onFallback()}};
  const deadline=setTimeout(fallback,4500);
  void import("./WebGLInvitation").then(m=>{if(active){clearTimeout(deadline);setPlayer(()=>m.default)}}).catch(fallback);
  return()=>{active=false;clearTimeout(deadline)};
 },[]);
 return Player?<Player w={w} onFinish={onFinish} onFallback={onFallback}/>:<div className="webgl-preparing" role="status">Đang chuẩn bị cảnh 3D… <button onClick={onFallback} className="button outline">Mở theo kiểu nhẹ</button></div>;
}
