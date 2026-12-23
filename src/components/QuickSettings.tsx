"use client";
import {useEffect,useRef,useState,type ChangeEvent} from "react";
import {X,RotateCcw,Save,Play,Pause,Upload,Settings2} from "lucide-react";
import {paperCovers,welcomeCovers,coverNames,coverDescriptions,themeNames,themes,palettes,demoTracks} from "@/lib/design-tokens";
import {defaultSettings,settingsSchema,type Settings} from "@/lib/studio";
import {localUpload,logDemo,saveStudio,studioDemo} from "@/lib/studio-demo";
export interface QuickSettingsProps{
 w:Settings;onChange:(w:Settings)=>void;onClose:()=>void;onReplay:()=>void;playing:boolean;onMusic:()=>void;
}
type Pair=[string,string];
export default function QuickSettings({w,onChange,onClose,onReplay,playing,onMusic}:QuickSettingsProps){
 const [assets,setAssets]=useState(()=>studioDemo().assets.filter(a=>a.mime.startsWith("audio/")));const [status,setStatus]=useState("");const [busy,setBusy]=useState(false);
 const baseline=useRef(structuredClone(w));const close=useRef<HTMLButtonElement>(null);
 useEffect(()=>{close.current?.focus({preventScroll:true});const key=(e:KeyboardEvent)=>{if(e.key==="Escape")onClose()};window.addEventListener("keydown",key);return()=>window.removeEventListener("keydown",key)},[onClose]);
 const update=(fn:(s:Settings)=>void)=>{const next=structuredClone(w);fn(next);onChange(next)};
 const theme=(v:Settings["theme"])=>update(s=>{s.theme=v;s.invitation.accent=palettes[v].accent;s.effects.petals=palettes[v].petals;s.invitation.customPalette=false;});
 const select=(label:string,value:string,options:Pair[],change:(v:string)=>void)=><label className="quick-field"><span>{label}</span><select aria-label={label} value={value} onChange={e=>change(e.target.value)}>{options.map(([v,n])=><option key={v} value={v}>{n}</option>)}</select></label>;
 const range=(label:string,value:number,min:number,max:number,step:number,change:(v:number)=>void)=><label className="quick-field quick-range"><span>{label} <output>{value}</output></span><input aria-label={label} type="range" min={min} max={max} step={step} value={value} onChange={e=>change(Number(e.target.value))}/></label>;
 const toggle=(label:string,value:boolean,change:(v:boolean)=>void)=><label className="quick-toggle"><span>{label}</span><input type="checkbox" checked={value} onChange={e=>change(e.target.checked)}/></label>;
 function save(){
  const p=settingsSchema.safeParse(w);if(!p.success){setStatus("Thiết lập chưa hợp lệ.");return;}
  try{const d=studioDemo();d.settings=p.data;logDemo(d,"quick-settings.publish");saveStudio(d);baseline.current=structuredClone(p.data);setStatus("Đã lưu vào trình duyệt và đồng bộ Studio.");}catch{setStatus("Không lưu được. Kiểm tra dung lượng trình duyệt.")}
 }
 async function upload(e:ChangeEvent<HTMLInputElement>){const file=e.target.files?.[0];e.target.value="";if(!file)return;setBusy(true);try{if(!["audio/mpeg","audio/mp4"].includes(file.type))throw Error("Chỉ chọn MP3 hoặc M4A.");const asset=await localUpload(file,false,"");setAssets(a=>[...a,asset]);update(s=>{s.music={src:asset.url,title:file.name.replace(/\.[^.]+$/,"").slice(0,100),artist:"Nhạc đã tải lên"}});setStatus("Đã thêm nhạc. Bấm Lưu để áp dụng lần sau.")}catch(err){setStatus(err instanceof Error?err.message:"Không tải được nhạc.")}finally{setBusy(false)}}
 return <aside className="quick-settings" role="region" aria-label="Tinh chỉnh giao diện">
  <header className="quick-head"><div><span className="quick-kicker"><Settings2 size={13}/> LOCAL MODE</span><h2>Tinh chỉnh thiệp cưới</h2></div><button ref={close} className="quick-icon" aria-label="Đóng tinh chỉnh" onClick={onClose}><X size={21}/></button></header>
  <div className="quick-scroll">
   <fieldset><legend>Kiểu mở thiệp</legend>{[{label:"Thiệp vật lý",items:paperCovers},{label:"Trải nghiệm chào đón",items:welcomeCovers}].map(group=><div key={group.label}><p className="quick-cover-group">{group.label}</p><div className="quick-cover-grid">{group.items.map(v=><button key={v} type="button" aria-pressed={w.effects.coverStyle===v} className="quick-cover-option" onClick={()=>update(s=>s.effects.coverStyle=v)}><span className={"quick-mini mini-"+v}><i/><b/><em>TU</em></span><strong>{coverNames[v]}</strong><small>{coverDescriptions[v]}</small></button>)}</div></div>)}
   <button className="quick-action" onClick={onReplay}><RotateCcw size={16}/> Xem lại màn hình mở thiệp</button>
   {select("Bề mặt sân khấu",w.effects.stageSurface,[["silk","Satin Couture"],["linen","Linen Atelier"],["studio","Studio Gradient"]],v=>update(s=>s.effects.stageSurface=v as Settings["effects"]["stageSurface"]))}
   {select("Chế độ chuyển động",w.effects.motionProfile,[["refined","Refined · mượt ưu tiên"],["balanced","Balanced · đầy đủ"],["minimal","Minimal · nhẹ nhất"]],v=>update(s=>s.effects.motionProfile=v as Settings["effects"]["motionProfile"]))}
   {range("Thời gian mở (giây)",w.effects.openingDuration,.7,15,.1,v=>update(s=>s.effects.openingDuration=v))}
   {select("Engine phong bì",w.effects.openingEngine,[["auto","Auto"],["webgl","Three.js"],["css","CSS nhẹ"]],v=>update(s=>s.effects.openingEngine=v as Settings["effects"]["openingEngine"]))}
   {select("Kiểu animation",w.effects.opening,[["atelier","Atelier"],["classic","Classic"],["instant","Mở ngay"]],v=>update(s=>s.effects.opening=v as Settings["effects"]["opening"]))}
   </fieldset>
   <fieldset><legend>Màu sắc &amp; bố cục</legend><div className="quick-swatches">{themes.map(t=><button key={t} title={themeNames[t]} aria-label={"Theme "+themeNames[t]} aria-pressed={w.theme===t} style={{"--swatch":palettes[t].scene,"--swatch-accent":palettes[t].primary} as React.CSSProperties} onClick={()=>theme(t)}><i/></button>)}</div>
   {select("Theme",w.theme,themes.map(t=>[t,themeNames[t]]),v=>theme(v as Settings["theme"]))}
   <label className="quick-field color-field"><span>Màu nhấn</span><input aria-label="Màu nhấn" type="color" value={w.invitation.accent} onChange={e=>update(s=>s.invitation.accent=e.target.value)}/></label>
   {toggle("Tự chọn màu nền và màu chính",w.invitation.customPalette,v=>update(s=>s.invitation.customPalette=v))}
   {w.invitation.customPalette&&<><label className="quick-field color-field"><span>Màu nền</span><input aria-label="Màu nền" type="color" value={w.invitation.pageColor} onChange={e=>update(s=>s.invitation.pageColor=e.target.value)}/></label><label className="quick-field color-field"><span>Màu chính</span><input aria-label="Màu chính" type="color" value={w.invitation.primaryColor} onChange={e=>update(s=>s.invitation.primaryColor=e.target.value)}/></label></>}
   {select("Layout",w.invitation.layout,[["auto","Theo theme"],["editorial","Editorial"],["classic","Classic Romance"],["modern","Modern Minimal"]],v=>update(s=>s.invitation.layout=v as Settings["invitation"]["layout"]))}
   {select("Kiểu thiệp lễ cưới",w.effects.ceremonyStyle,[["suite","Stationery Suite"],["classic","Classic Cards"]],v=>update(s=>s.effects.ceremonyStyle=v as Settings["effects"]["ceremonyStyle"]))}
   {select("Font tiêu đề",w.invitation.font,[["editorial","Cormorant Garamond"],["classic","Georgia"],["modern","Be Vietnam Pro"]],v=>update(s=>s.invitation.font=v as Settings["invitation"]["font"]))}
   {select("Font nhấn",w.invitation.highlightFont,[["italic","Italic"],["roman","Roman"],["script","Script"]],v=>update(s=>s.invitation.highlightFont=v as Settings["invitation"]["highlightFont"]))}
   {select("Chất liệu giấy",w.invitation.paper,[["linen","Linen"],["smooth","Giấy mịn"],["gold","Champagne"]],v=>update(s=>s.invitation.paper=v as Settings["invitation"]["paper"]))}
   {select("Font nội dung",w.invitation.bodyFont,[["beVietnam","Be Vietnam Pro"],["system","System sans"],["serif","Georgia"]],v=>update(s=>s.invitation.bodyFont=v as Settings["invitation"]["bodyFont"]))}
   {select("Khoảng cách",w.invitation.density,[["airy","Rộng thoáng"],["balanced","Cân bằng"],["compact","Gọn"]],v=>update(s=>s.invitation.density=v as Settings["invitation"]["density"]))}
   {range("Cỡ chữ nội dung",w.invitation.bodySize,13,18,1,v=>update(s=>s.invitation.bodySize=v))}
   {range("Tỉ lệ tiêu đề",w.invitation.typeScale,.85,1.2,.05,v=>update(s=>s.invitation.typeScale=v))}
   </fieldset>
   <fieldset><legend>Nhạc nền</legend>{select("Bản nhạc",w.music.src,[...demoTracks.map(t=>[t.src,t.title] as Pair),...assets.map(a=>[a.url,a.name] as Pair),...(!demoTracks.some(t=>t.src===w.music.src)&&!assets.some(a=>a.url===w.music.src)?[[w.music.src,w.music.title] as Pair]:[])],v=>{const song=demoTracks.find(t=>t.src===v);if(song)update(s=>s.music={...song});else{const a=assets.find(t=>t.url===v);if(a)update(s=>s.music={src:a.url,title:a.name.slice(0,100),artist:"Nhạc đã tải lên"})}})}
   <div className="quick-audio-row"><button className="quick-action" onClick={onMusic}>{playing?<Pause size={16}/>:<Play size={16}/>} {playing?"Tạm dừng":"Nghe thử"}</button><label className="quick-action quick-upload"><Upload size={16}/> Nhạc MP3/M4A<input aria-label="Tải nhạc Việt đã cấp phép" type="file" accept="audio/mpeg,audio/mp4" disabled={busy} onChange={upload}/></label></div>
   {range("Âm lượng",w.effects.musicVolume,0,1,.05,v=>update(s=>s.effects.musicVolume=v))}
   {toggle("Phát nhạc khi mở thiệp",w.effects.musicAutoplay,v=>update(s=>s.effects.musicAutoplay=v))}
   <small>Chỉ tải nhạc bạn có quyền sử dụng. Không có âm thanh mở thư.</small>
   </fieldset>
   <fieldset><legend>Hero &amp; cánh hoa</legend>
   {select("Hero",w.effects.hero,[["cinematic","Cinematic"],["still","Ảnh tĩnh"],["film","Video"]],v=>update(s=>s.effects.hero=v as Settings["effects"]["hero"]))}
   {range("Thời gian một góc quay",w.effects.shotDuration,5,20,1,v=>update(s=>s.effects.shotDuration=v))}
   {select("Chuyển động máy",w.effects.heroMotion,[["varied","Đa góc"],["push","Tiến"],["pull","Lùi"],["pan","Pan"],["static","Tĩnh"]],v=>update(s=>s.effects.heroMotion=v as Settings["effects"]["heroMotion"]))}
   {range("Cường độ máy",w.effects.heroIntensity,0,16,1,v=>update(s=>s.effects.heroIntensity=v))}
   {range("Crossfade",w.effects.heroTransition,.3,2.5,.1,v=>update(s=>s.effects.heroTransition=v))}
   {select("Cánh hoa",w.effects.petals,[["rose","Hồng tươi"],["ivory","Trắng kem"],["gold","Vàng"],["none","Tắt"]],v=>update(s=>s.effects.petals=v as Settings["effects"]["petals"]))}
   {range("Mật độ hoa",w.effects.petalDensity,0,24,1,v=>update(s=>s.effects.petalDensity=v))}
   {range("Thời gian rơi",w.effects.petalSpeed,6,24,1,v=>update(s=>s.effects.petalSpeed=v))}
   {toggle("Hoa trên màn hình mở",w.effects.introPetals,v=>update(s=>s.effects.introPetals=v))}
   {toggle("Hoa ở Hero",w.effects.heroPetals,v=>update(s=>s.effects.heroPetals=v))}
   {toggle("Nghiêng thiệp khi hover",w.effects.hoverTilt,v=>update(s=>s.effects.hoverTilt=v))}
   {range("Handoff (giây)",w.effects.handoffDuration,.1,1.5,.05,v=>update(s=>s.effects.handoffDuration=v))}
   {toggle("Hiệu ứng khi cuộn",w.effects.scrollReveal,v=>update(s=>s.effects.scrollReveal=v))}
   </fieldset>
  </div>
  <footer className="quick-footer"><div role="status">{status||"Xem trước tức thì · Lưu để giữ thiết kế."}</div><div><button className="quick-action" onClick={()=>{onChange(structuredClone(baseline.current));setStatus("Đã khôi phục bản khi mở panel.")}}>Hoàn tác</button><button className="quick-action" onClick={()=>update(s=>{s.theme=defaultSettings.theme;s.invitation={...defaultSettings.invitation};s.effects={...defaultSettings.effects}})}>Mặc định</button><button className="quick-action quick-save" disabled={busy} onClick={save}><Save size={16}/> Lưu</button></div></footer>
 </aside>
}
