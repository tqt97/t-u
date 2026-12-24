"use client";
import {useEffect,useRef,useState} from "react";
import {CoverArtwork} from "./CoutureCover";
import {InvitationEnvelope} from "./InvitationScene";
import {coverNames,designClasses,designStyle,paperCovers} from "@/lib/design-tokens";
import {frameSummary} from "@/lib/atelier-motion";
import type {Settings} from "@/lib/studio";
type Cover=typeof paperCovers[number];
type Result=ReturnType<typeof frameSummary>&{cover:Cover;elapsed:number;duration:number};
export function AtelierControls({w,edit}:{w:Settings;edit:(fn:(s:Settings)=>void)=>void}){
 return <div className="joaillerie-panel">
 <label>Optical material engine<select aria-label="Optical material engine" value={w.effects.atelierDetail} onChange={e=>edit(s=>s.effects.atelierDetail=e.target.value as Settings["effects"]["atelierDetail"])}><option value="realistic">Atelier Motion</option><option value="heritage">Maison v2.1</option></select></label>
 <label>Ánh sáng vật liệu · {w.effects.atelierLight}%<input aria-label="Ánh sáng vật liệu" type="range" min="0" max="100" value={w.effects.atelierLight} onChange={e=>edit(s=>s.effects.atelierLight=Number(e.target.value))}/></label>
 <label>Độ lắng khi thả thiệp · {w.effects.atelierReturn} ms<input aria-label="Độ lắng khi thả thiệp" type="range" min="100" max="600" step="20" value={w.effects.atelierReturn} onChange={e=>edit(s=>s.effects.atelierReturn=Number(e.target.value))}/></label>
 </div>
}
export function AtelierLab({w}:{w:Settings}){
 const [cover,setCover]=useState<Cover>("gatefold");
 const [job,setJob]=useState<{covers:Cover[];settings:Settings;id:number}|null>(null);
 const [index,setIndex]=useState(0),[opening,setOpening]=useState(false),[results,setResults]=useState<Result[]>([]),[status,setStatus]=useState("");
 const nextId=useRef(0);
 const active=job?.covers[index]??cover,settings=job?.settings??w;
 const preview={...settings,effects:{...settings.effects,coverStyle:active,openingEngine:"css" as const}};
 function start(all:boolean){if(document.hidden||matchMedia("(prefers-reduced-motion: reduce)").matches){setStatus("Cần tab hiển thị và cho phép chuyển động để đo.");return}setResults([]);setIndex(0);setOpening(false);setStatus("Đang đo CSS 3D…");setJob({covers:all?[...paperCovers]:[cover],settings:structuredClone(w),id:++nextId.current})}
 useEffect(()=>{
  if(!job)return;
  let raf=0,last=0,start=0;const frames:number[]=[];
  const duration=job.settings.effects.openingDuration*1000;
  const cancel=()=>{cancelAnimationFrame(raf);setJob(null);setOpening(false);setStatus("Đã hủy phép đo: tab bị ẩn.")};
  const visibility=()=>{if(document.hidden)cancel()};
  const sample=(now:number)=>{if(!start){start=now;last=now;setOpening(true)}else{frames.push(now-last);last=now}
   if(now-start<duration){raf=requestAnimationFrame(sample);return}
   const row={cover:job.covers[index],duration,elapsed:Math.round(now-start),...frameSummary(frames)};
   setResults(old=>[...old,row]);setOpening(false);
   if(index+1<job.covers.length)setIndex(i=>i+1);else{setJob(null);setStatus("Đã hoàn tất. Kết quả chỉ phản ánh trình duyệt và viewport hiện tại.")}
  };
  raf=requestAnimationFrame(()=>{raf=requestAnimationFrame(sample)});
  document.addEventListener("visibilitychange",visibility);
  return()=>{cancelAnimationFrame(raf);document.removeEventListener("visibilitychange",visibility)};
 },[job,index]);
 function download(){const blob=new Blob([JSON.stringify({version:"2.2.0",scope:"CSS preview only",viewport:{width:innerWidth,height:innerHeight},results},null,2)],{type:"application/json"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="tu-atelier-performance.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
 return <div className="atelier-lab"><p>Đo thời gian khung hình requestAnimationFrame của 7 kiểu thiệp CSS trên thiết bị đang dùng. Không phải điểm Lighthouse, GPU FPS hoặc đo WebGL.</p>
 <label>Kiểu thiệp thử<select aria-label="Kiểu thiệp thử" value={cover} disabled={!!job} onChange={e=>setCover(e.target.value as Cover)}>{paperCovers.map(c=><option key={c} value={c}>{coverNames[c]}</option>)}</select></label>
 <div className={"lab-preview "+designClasses(preview)} style={designStyle(preview)} key={(job?.id??0)+":"+active}>{active==="envelope"?<InvitationEnvelope w={preview} opening={opening}/>:<CoverArtwork w={preview} opening={opening}/>}</div>
 <div className="joaillerie-controls"><button className="button dark" disabled={!!job} onClick={()=>start(false)}>Đo kiểu này</button><button className="button outline" disabled={!!job} onClick={()=>start(true)}>Đo cả 7 kiểu</button><button className="button outline" disabled={!job} onClick={()=>{setJob(null);setOpening(false);setStatus("Đã dừng.")}}>Dừng</button><button className="button outline" disabled={!results.length||!!job} onClick={download}>Xuất JSON</button></div>
 <p role="status">{status}</p><div className="lab-table"><table><thead><tr><th>Thiệp</th><th>Khung</th><th>p95 (ms)</th><th>RAF/s</th><th>&gt;34ms</th></tr></thead><tbody>{results.map(r=><tr key={r.cover}><td>{coverNames[r.cover]}</td><td>{r.frames}</td><td>{r.p95??"—"}</td><td>{r.fps??"—"}</td><td>{r.slow}</td></tr>)}</tbody></table></div>
 </div>
}
