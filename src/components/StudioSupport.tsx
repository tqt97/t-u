"use client";
import {useEffect,useRef,useState,type FormEvent} from "react";
import {useReportWebVitals} from "next/web-vitals";
import Image from "next/image";
import {shrinkGuestPhoto} from "@/lib/upload-client";
import {useMediaSource} from "./useMediaSource";
import {studioDemo,saveStudio,localUpload} from "@/lib/studio-demo";
import type {Asset} from "@/lib/studio";
export function StudioImage(props:React.ComponentProps<typeof Image>){const raw=props.src;const src=useMediaSource(typeof raw==="string"?raw:"");if(typeof raw==="string"&&!src)return null;return <Image {...props} src={typeof raw==="string"?src:raw} alt={props.alt} unoptimized={typeof raw==="string"&&(raw.startsWith("data:")||raw.startsWith("local-media:")||raw.startsWith("/api/media/"))}/>}
export function track(event:string,value=1){
 void fetch("/api/analytics",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({event,value}),keepalive:true}).then(r=>r.json()).then(body=>{if(body.mode==="demo"){const d=studioDemo();d.analytics.unshift({id:crypto.randomUUID(),event,value,created_at:new Date().toISOString()});d.analytics=d.analytics.slice(0,1000);saveStudio(d)}}).catch(()=>{});
}
export function Vitals({enabled}:{enabled:boolean}){useReportWebVitals(metric=>{if(enabled)track(metric.name,metric.value)});return null}
export function Captcha({onToken}:{onToken:(token:string)=>void}){
 const box=useRef<HTMLDivElement>(null);const [siteKey,setSiteKey]=useState("");
 useEffect(()=>{fetch("/api/settings").then(r=>r.json()).then(d=>setSiteKey(d.captcha||"")).catch(()=>{})},[]);
 useEffect(()=>{
  if(!siteKey||!box.current)return;let active=true;let id:string|undefined;
  type Turnstile={render:(el:HTMLElement,opts:Record<string,unknown>)=>string;remove:(id:string)=>void};
  const get=()=> (window as unknown as {turnstile?:Turnstile}).turnstile;
  const render=()=>{if(active&&box.current&&get())id=get()!.render(box.current,{"sitekey":siteKey,callback:onToken,"expired-callback":()=>onToken("")})};
  if(get())render();else{let script=document.querySelector<HTMLScriptElement>("#qu-turnstile");if(!script){script=document.createElement("script");script.id="qu-turnstile";script.src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";script.async=true;document.head.append(script)}script.addEventListener("load",render,{once:true})}
  return()=>{active=false;if(id)get()?.remove(id)};
 },[siteKey,onToken]);
 return <div ref={box}/>;
}
export function PhotoWall({token}:{token?:string}){
 const [items,setItems]=useState<Asset[]>([]),[mode,setMode]=useState(""),[message,setMessage]=useState(""),[busy,setBusy]=useState(false),[captcha,setCaptcha]=useState("");
 useEffect(()=>{fetch("/api/media").then(r=>r.json()).then(d=>{setMode(d.mode);setItems(d.mode==="demo"?studioDemo().assets.filter(a=>a.wall&&a.approved):d.assets||[])}).catch(()=>{})},[]);
 async function send(e:FormEvent<HTMLFormElement>){
  e.preventDefault();const form=e.currentTarget,body=new FormData(form),file=body.get("file");if(!(file instanceof File)||!file.size){setMessage("Chọn ảnh trước.");return}
  setBusy(true);setMessage("");
  try{if(mode==="demo")await localUpload(file,true,String(body.get("caption")||""));else{body.set("file",await shrinkGuestPhoto(file));body.set("wall","true");body.set("token",token||"");body.set("captcha",captcha);const res=await fetch("/api/media",{method:"POST",body});const data=await res.json();if(!res.ok)throw Error(data.error)}form.reset();setMessage("Ảnh đã gửi, đang chờ duyệt.")}catch(e){setMessage(e instanceof Error?e.message:"Không gửi được ảnh.")}finally{setBusy(false)}
 }
 return <section className="section photo-wall" id="photo-wall"><header className="section-title"><span className="eyebrow">OUR SHARED MEMORIES</span><h2>Khoảnh khắc cùng bạn</h2><p>Gửi ảnh kỷ niệm để chúng mình lưu giữ ngày vui.</p></header><form className="form-card wall-form" onSubmit={send}><label>Chọn ảnh (tối đa 10 MB)<input name="file" type="file" accept="image/jpeg,image/png,image/webp" required/></label><label>Chú thích<input name="caption" maxLength={150}/></label><Captcha onToken={setCaptcha}/><button className="button dark" disabled={busy}>Gửi ảnh</button><p role="status">{message}</p>{mode==="live"&&!token&&<small>Cần link thiệp riêng để gửi ảnh.</small>}</form><div className="wall-grid">{items.map(a=><figure key={a.id}><div><StudioImage src={a.url} alt={a.caption||"Ảnh khách mời"} fill sizes="(max-width:760px) 45vw, 26vw" className="object-cover"/></div><figcaption>{a.caption}</figcaption></figure>)}</div></section>
}
export function PwaRegister(){useEffect(()=>{if("serviceWorker" in navigator)void navigator.serviceWorker.register("/sw.js").catch(()=>{})},[]);return null}
