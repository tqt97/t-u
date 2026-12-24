"use client";
import {useState} from "react";
import {designClasses,designStyle,coverNames} from "@/lib/design-tokens";
import {defaultTimeline,timelinePoints} from "@/lib/opening-timeline";
import {storyboardPlan} from "@/lib/storyboard";
import {applyDesign,buildThemePackage,downloadTheme,readThemePackage} from "@/lib/theme-package";
import {CoverArtwork} from "./CoutureCover";
import {InvitationEnvelope} from "./InvitationScene";
import {StudioImage} from "./StudioSupport";
import type {Settings,StoryboardShot} from "@/lib/studio";
type EditorProps={w:Settings;edit:(fn:(s:Settings)=>void)=>void};
export function MaterialControls({w,edit}:EditorProps){
 return <div className="joaillerie-panel"><label>Chất liệu bề mặt<select aria-label="Chất liệu bề mặt" value={w.effects.material} onChange={e=>edit(s=>s.effects.material=e.target.value as Settings["effects"]["material"])}><option value="cotton">Cotton · giấy sợi ép nổi</option><option value="satin">Satin · lụa ánh ngọc</option><option value="velvet">Velvet · nhung couture</option><option value="vellum">Vellum · giấy mịn ánh sương</option></select></label>
 <label>Chất lượng thích ứng<select aria-label="Chất lượng thích ứng" value={w.effects.performancePolicy} onChange={e=>edit(s=>s.effects.performancePolicy=e.target.value as Settings["effects"]["performancePolicy"])}><option value="auto">Auto · theo khả năng thiết bị</option><option value="premium">Premium · ưu tiên chất liệu</option><option value="eco">Eco · tiết kiệm GPU</option></select></label></div>
}
function MiniPreview({w,scrub,playing=false,compare=false}:{w:Settings;scrub?:number;playing?:boolean;compare?:boolean}){
 const opening=playing||(scrub!==undefined&&scrub>0);
 return <div className={"joaillerie-preview "+designClasses(w)} style={designStyle(w)}>
 <span className="eyebrow">{coverNames[w.effects.coverStyle]}</span>
 {w.effects.coverStyle==="envelope"?<InvitationEnvelope w={w} opening={opening} scrub={scrub===0?undefined:scrub}/>:<CoverArtwork w={w} opening={opening} scrub={scrub===0?undefined:scrub}/>}
 <h3>{w.groom} &amp; {w.bride}</h3><span className="eyebrow">{w.dateLabel}</span>
 {compare&&<div className="joaillerie-mini-ceremony"><span className="eyebrow">THE CEREMONY</span><div>{w.events.map(e=><article key={e.title}><strong>{e.title}</strong><small>{e.time} · {e.date}</small><small>{e.venue}</small></article>)}</div><span className="joaillerie-mini-cta">Xác nhận tham dự</span></div>}
 </div>
}
export function TimelineEditor({w,edit}:EditorProps){
 const [scrub,setScrub]=useState(0);
 const [playing,setPlaying]=useState(false);
 const t=w.effects.timeline,points=timelinePoints(t);
 const fields=[["release","Kết thúc tháo niêm phong",8,Math.min(60,t.unfold-8)],["unfold","Kết thúc mở nắp / cánh",t.release+8,Math.min(82,t.present-8)],["present","Kết thúc rút thiệp",Math.max(32,t.unfold+8),94]] as const;
 return <div className="joaillerie-panel">
 <p>Chỉnh ba mốc thời gian theo tỷ lệ của tổng thời lượng. Dùng thanh tua để xem chính xác khung hình CSS.</p>
 <div className="joaillerie-phase-track">{points.slice(1).map((p,i)=><span key={i} style={{flex:p-points[i]}} title={((p-points[i])*w.effects.openingDuration).toFixed(2)+"s"}/>)}</div>
 {fields.map(([key,label,min,max])=><label key={key}>{label}: {t[key]}% · {(t[key]/100*w.effects.openingDuration).toFixed(2)}s<input aria-label={label} type="range" min={min} max={max} value={t[key]} onChange={e=>{setPlaying(false);edit(s=>s.effects.timeline[key]=Number(e.target.value))}}/></label>)}
 <label>Timeline tổng (giây)<input aria-label="Timeline tổng (giây)" type="range" min=".7" max="15" step=".1" value={w.effects.openingDuration} onChange={e=>{setPlaying(false);edit(s=>s.effects.openingDuration=Number(e.target.value))}}/> {w.effects.openingDuration}s</label>
 <label>Tua khung hình mở thiệp<input aria-label="Tua khung hình mở thiệp" type="range" min="0" max="100" value={scrub} onChange={e=>{setPlaying(false);setScrub(Number(e.target.value))}}/> {scrub}%</label>
 <MiniPreview key={playing?"play":"scrub"} w={w} scrub={playing?undefined:scrub/100} playing={playing}/>
 <div className="joaillerie-controls"><button type="button" className="button outline" onClick={()=>{setPlaying(false);setScrub(0)}}>Về đầu</button><button type="button" className="button dark" onClick={()=>{setScrub(0);setPlaying(v=>!v)}}>{playing?"Dừng preview timeline":"Chạy preview timeline"}</button><button type="button" className="button outline" onClick={()=>{edit(s=>s.effects.timeline={...defaultTimeline});setScrub(0);setPlaying(false)}}>Timeline mặc định</button></div>
 <small>Preview tua dùng CSS 3D; nút Thử mở thiệp ở tab Thiết kế dùng engine đã chọn. Direct Editorial không có animation mở.</small>
 </div>
}
const motions=["varied","push","pull","pan","glide","reveal","static"] as const;
export function StoryboardEditor({w,edit}:EditorProps){
 const plan=storyboardPlan(w);
 function update(fn:(p:StoryboardShot[])=>void){edit(s=>{const rows=storyboardPlan(s).map(({src,...shot})=>{void src;return shot});fn(rows);s.effects.storyboard=rows})}
 return <div className="joaillerie-panel"><p>Chỉnh thứ tự, thời lượng và góc máy cho từng ảnh. Dùng ảnh Hero, album hoặc danh sách góc quay trong tab Nội dung.</p>
 <div className="joaillerie-controls"><button type="button" className="button outline" onClick={()=>edit(s=>s.effects.storyboard=[])}>Dùng hiệu ứng Hero chung</button></div>
 {plan.map((shot,i)=><article className="joaillerie-story-row" key={shot.sourceIndex}>
 <div><div className="joaillerie-thumb"><StudioImage src={shot.src} alt={"Góc quay "+(i+1)} fill sizes="114px" className="object-cover"/></div><strong>Góc {i+1}</strong><div className="joaillerie-controls"><button type="button" aria-label={"Góc "+(i+1)+" lên"} disabled={i===0} onClick={()=>update(a=>{[a[i-1],a[i]]=[a[i],a[i-1]]})}>↑</button><button type="button" aria-label={"Góc "+(i+1)+" xuống"} disabled={i===plan.length-1} onClick={()=>update(a=>{[a[i+1],a[i]]=[a[i],a[i+1]]})}>↓</button></div></div>
 <div className="joaillerie-story-fields"><label>Giữ ảnh (giây)<input aria-label={"Thời lượng góc "+(i+1)} type="number" min="3" max="20" step=".5" value={shot.duration} onChange={e=>update(a=>a[i].duration=Math.max(3,Math.min(20,Number(e.target.value))))}/></label>
 <label>Chuyển cảnh (giây)<input aria-label={"Chuyển cảnh góc "+(i+1)} type="number" min=".3" max="2.5" step=".1" value={shot.transition} onChange={e=>update(a=>a[i].transition=Math.max(.3,Math.min(2.5,Number(e.target.value))))}/></label>
 <label>Camera<select aria-label={"Camera góc "+(i+1)} value={shot.motion} onChange={e=>update(a=>a[i].motion=e.target.value as StoryboardShot["motion"])}>{motions.map(m=><option key={m}>{m}</option>)}</select></label>
 <label>Vị trí ảnh<select aria-label={"Vị trí góc "+(i+1)} value={shot.focus} onChange={e=>update(a=>a[i].focus=e.target.value as StoryboardShot["focus"])}>{["center","top","bottom"].map(m=><option key={m}>{m}</option>)}</select></label>
 <label>Kiểu chuyển<select aria-label={"Kiểu chuyển góc "+(i+1)} value={shot.dissolve} onChange={e=>update(a=>a[i].dissolve=e.target.value as StoryboardShot["dissolve"])}>{["silk","classic","cut"].map(m=><option key={m}>{m}</option>)}</select></label></div></article>)}
 </div>
}
export function CompareDesigns({w,edit,setStatus}:EditorProps&{setStatus:(v:string)=>void}){
 const [a,setA]=useState<Settings|null>(null),[b,setB]=useState<Settings|null>(null);
 const [position,setPosition]=useState(0);
 const capture=(side:"a"|"b")=>{const snapshot=structuredClone(w);(side==="a"?setA:setB)(snapshot)};
 const apply=(s:Settings)=>{edit(d=>applyDesign(d,buildThemePackage(s,"So sánh").design));setStatus("Đã áp dụng thiết kế. Bấm Xuất bản.")};
 return <div className="joaillerie-panel"><p>Chụp A, thay đổi theme hoặc recipe ở tab Thiết kế, sau đó chụp B. So sánh cùng một mốc mở và áp dụng bản ưa thích.</p>
 <div className="joaillerie-controls"><button type="button" className="button outline" onClick={()=>capture("a")}>Chụp thiết kế A</button><button type="button" className="button outline" onClick={()=>capture("b")}>Chụp thiết kế B</button></div>
 <label>Mốc so sánh<input aria-label="Mốc so sánh" type="range" min="0" max="100" value={position} onChange={e=>setPosition(Number(e.target.value))}/> {position}%</label>
 <div className="joaillerie-compare">{([["A",a],["B",b]] as const).map(([label,s])=><article key={label}><strong>Thiết kế {label}</strong>{s?<><MiniPreview w={s} scrub={position/100} compare/><button type="button" className="button dark" onClick={()=>apply(s)}>Áp dụng {label}</button></>:<p>Chưa chụp thiết kế.</p>}</article>)}</div>
 </div>
}
export function PortableTheme({w,edit,setStatus}:EditorProps&{setStatus:(v:string)=>void}){
 return <div className="joaillerie-panel"><p>Gói JSON v2 chứa màu, layout, typography, material, timeline và storyboard theo vị trí ảnh. Không chứa khách mời, ngày, địa điểm, nhạc hoặc ảnh riêng.</p>
 <button type="button" className="button outline" onClick={()=>{try{downloadTheme(w,"TU Haute Joaillerie");setStatus("Đã chuẩn bị file Wedding Theme v2.")}catch{setStatus("Cấu hình thiết kế chưa hợp lệ.")}}}>Xuất Wedding Theme v2</button>
 <label>Nhập Wedding Theme v2<input aria-label="Nhập Wedding Theme v2" type="file" accept=".json,application/json" onChange={async e=>{const f=e.currentTarget.files?.[0];e.currentTarget.value="";if(!f)return;try{if(f.size>100000)throw Error();const d=readThemePackage(JSON.parse(await f.text()));edit(s=>applyDesign(s,d));setStatus("Đã nhập Wedding Theme. Bấm Xuất bản.")}catch{setStatus("Gói Wedding Theme không hợp lệ.")}}}/></label></div>
}
