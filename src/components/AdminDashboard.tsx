"use client";
import {useCallback,useEffect,useState,type FormEvent} from "react";
import QRCode from "qrcode";
import Link from "next/link";
import {ArrowUpRight,Check,Copy,Download,Heart,LogOut,Plus,QrCode,RefreshCw,Search,Users} from "lucide-react";
import {demoData,newDemoInvitation,saveDemo} from "@/lib/demo";
import {emptyData,invitationSchema,invitationUrl,metrics,rsvpCsv,type AdminData} from "@/lib/invitations";

export default function AdminDashboard(){
 const [mode,setMode]=useState<"demo"|"live"|null>(null),[logged,setLogged]=useState(false),[data,setData]=useState<AdminData>(emptyData),[tab,setTab]=useState("guests"),[search,setSearch]=useState(""),[status,setStatus]=useState(""),[busy,setBusy]=useState(false),[link,setLink]=useState(""),[qr,setQr]=useState("");
 const update=useCallback(async()=>{
  try{
   const res=await fetch("/api/admin",{cache:"no-store"}),body=await res.json();
   setMode(body.mode??"live");
   if(body.mode==="demo"){setLogged(true);setData(demoData());return}
   if(res.status===401){setLogged(false);return}
   if(!res.ok)throw Error(body.error||"Không thể tải dữ liệu.");
   setLogged(true);setData(body.data);
  }catch(e){setStatus(e instanceof Error?e.message:"Không thể tải dữ liệu.")}
 },[]);
 useEffect(()=>{const timer=setTimeout(()=>void update(),0);return()=>clearTimeout(timer)},[update]);
 useEffect(()=>{let active=true;if(link)QRCode.toDataURL(link,{width:340,margin:2,color:{dark:"#384032",light:"#fffdf8"}}).then(v=>{if(active)setQr(v)}).catch(()=>setStatus("Không thể tạo QR."));return()=>{active=false}},[link]);
 async function request(action:Record<string,unknown>){
  const res=await fetch("/api/admin",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(action)});const result=await res.json();if(!res.ok)throw Error(result.error||"Thao tác thất bại.");return result;
 }
 async function login(e:FormEvent<HTMLFormElement>){
  e.preventDefault();setBusy(true);setStatus("");
  try{await request({action:"login",password:new FormData(e.currentTarget).get("password")});await update()}catch(e){setStatus(e instanceof Error?e.message:"Đăng nhập thất bại.")}finally{setBusy(false)}
 }
 async function create(e:FormEvent<HTMLFormElement>){
  e.preventDefault();const form=e.currentTarget;const parsed=invitationSchema.safeParse(Object.fromEntries(new FormData(form)));if(!parsed.success){setStatus("Vui lòng kiểm tra tên/số khách.");return}
  setBusy(true);setStatus("");
  try{
   const token=mode==="demo"?newDemoInvitation(parsed.data.name,parsed.data.max_guests):(await request({action:"create",...parsed.data})).token;
   setQr("");setLink(invitationUrl(location.origin,token));form.reset();await update();setStatus("Đã tạo thiệp riêng. Hãy lưu đường dẫn hoặc tải mã QR.");
  }catch(e){setStatus(e instanceof Error?e.message:"Không thể tạo thiệp.")}finally{setBusy(false)}
 }
 async function action(action:string,id:string,approved?:boolean){
  if(["revoke","rotate","deleteWish"].includes(action)&&!window.confirm(action==="rotate"?"Tạo token mới sẽ làm link cũ mất hiệu lực. Tiếp tục?":"Xác nhận thao tác này?"))return;
  setBusy(true);setStatus("");
  try{
   if(mode==="demo"){
    const d=demoData();
    if(action==="revoke")d.invitations=d.invitations.map(i=>i.id===id?{...i,active:false}:i);
    if(action==="rotate"){
     const token=Array.from(crypto.getRandomValues(new Uint8Array(32)),b=>b.toString(16).padStart(2,"0")).join("");
     d.tokens[id]=token;d.invitations=d.invitations.map(i=>i.id===id?{...i,active:true}:i);setQr("");setLink(invitationUrl(location.origin,token));
    }
    if(action==="moderate")d.wishes=d.wishes.map(w=>w.id===id?{...w,approved:!!approved}:w);
    if(action==="deleteWish")d.wishes=d.wishes.filter(w=>w.id!==id);
    saveDemo(d);
   }else{
    const result=await request({action,id,approved});
    if(result.token){setQr("");setLink(invitationUrl(location.origin,result.token))}
   }
   await update();setStatus("Đã cập nhật.");
  }catch(e){setStatus(e instanceof Error?e.message:"Thao tác thất bại.")}finally{setBusy(false)}
 }
 function downloadCsv(){
  const url=URL.createObjectURL(new Blob([rsvpCsv(data.rsvps)],{type:"text/csv;charset=utf-8"}));
  const a=document.createElement("a");a.href=url;a.download="qu-rsvp.csv";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)
 }
 async function copyLink(){try{await navigator.clipboard.writeText(link);setStatus("Đã sao chép link.")}catch{setStatus("Hãy chọn và sao chép đường dẫn thủ công.")}}
 const stats=metrics(data);const matches=(name:string)=>name.toLocaleLowerCase("vi").includes(search.toLocaleLowerCase("vi").trim());
 return <main className="admin-page">
  <header className="admin-header"><div><Link href="/" className="admin-brand">TU <span>THE WEDDING EXPERIENCE</span></Link><h1>Quản lý ngày vui</h1><p>Quốc Tuấn &amp; Kiều Uyên</p></div><div className="admin-actions"><Link className="button outline" href="/studio">Wedding Studio</Link><Link className="button outline" href="/check-in">Check-in</Link><Link className="button outline" href="/">Xem thiệp <ArrowUpRight size={15}/></Link>{mode==="live"&&logged&&<button className="button outline" onClick={async()=>{try{await request({action:"logout"});setLogged(false);setData(emptyData);setLink("");setQr("")}catch{setStatus("Không thể đăng xuất.")}}}><LogOut size={15}/> Đăng xuất</button>}</div></header>
  {mode==="demo"&&<p className="admin-banner">Chế độ demo — chỉ lưu dữ liệu trên trình duyệt này, không yêu cầu đăng nhập và không đồng bộ liên thiết bị.</p>}
  <p role="status" className="admin-status">{status}</p>
  {!logged&&mode==="live"&&<form className="form-card admin-login" onSubmit={login}><h3>Đăng nhập quản trị</h3><label>Mật khẩu<input type="password" name="password" required autoComplete="current-password"/></label><button className="button dark" disabled={busy}>Đăng nhập</button></form>}
  {logged&&<>
   <div className="admin-metrics">{[["Thiệp đang hoạt động",stats.invited],["Đã xác nhận",stats.confirmed],["Số người tham dự",stats.people],["Từ chối",stats.declined],["Chưa phản hồi",stats.pending],["Lời chúc chờ duyệt",stats.wishes]].map(([label,value])=><div key={label}><span>{label}</span><strong>{value}</strong></div>)}</div>
   <div className="admin-layout">
    <aside className="form-card"><h3>Tạo thiệp riêng</h3><form onSubmit={create}><label>Tên khách mời<input name="name" required minLength={2} maxLength={100} placeholder="Anh Minh & gia đình"/></label><label>Số khách tối đa<select name="max_guests">{[1,2,3,4,5,6].map(n=><option key={n}>{n}</option>)}</select></label><button className="button dark" disabled={busy}><Plus size={16}/> Tạo thiệp</button></form>
      {link&&<div className="invite-result"><h4><QrCode size={18}/> QR thiệp mời</h4>{qr&&/* QR generated from user-created private URL */<span className="qr-image" style={{backgroundImage:`url("${qr}")`}} role="img" aria-label="QR thiệp mời"/>}<input aria-label="Đường dẫn thiệp" readOnly value={link} onFocus={e=>e.target.select()}/><div className="admin-actions"><button className="button outline" onClick={copyLink}><Copy size={14}/> Sao chép</button>{qr&&<a className="button outline" href={qr} download="qu-invitation.png"><Download size={14}/> QR</a>}</div><a className="button outline" href={link} target="_blank" rel="noreferrer">Mở thiệp <ArrowUpRight size={14}/></a><small>Token riêng chỉ hiển thị lúc tạo hoặc làm mới. Không chia sẻ công khai.</small></div>}
    </aside>
    <section className="admin-table-panel"><div className="admin-tabs">{[["guests","Khách mời"],["rsvp","RSVP"],["wishes","Lời chúc"]].map(([id,name])=><button className={tab===id?"active":""} key={id} onClick={()=>setTab(id)}>{name}</button>)}<button aria-label="Tải lại" onClick={update}><RefreshCw size={17}/></button></div><div className="admin-toolbar"><label><Search size={17}/><input aria-label="Tìm khách mời" placeholder="Tìm theo tên..." value={search} onChange={e=>setSearch(e.target.value)}/></label>{tab==="rsvp"&&<button className="button outline" onClick={downloadCsv}><Download size={16}/> CSV</button>}</div>
    {tab==="guests"&&<div className="admin-table-wrap"><table><thead><tr><th>Khách mời</th><th>Giới hạn</th><th>Trạng thái</th><th>Thao tác</th></tr></thead><tbody>{data.invitations.filter(i=>matches(i.name)).map(i=><tr key={i.id}><td>{i.name}</td><td>{i.max_guests}</td><td>{!i.active?"Thu hồi":data.rsvps.some(r=>r.invitation_id===i.id)?"Đã phản hồi":"Chờ"}</td><td><div className="table-actions"><button disabled={busy} onClick={()=>action("rotate",i.id)}>Tạo link mới</button>{i.active&&<button disabled={busy} onClick={()=>action("revoke",i.id)}>Thu hồi</button>}</div></td></tr>)}</tbody></table>{!data.invitations.filter(i=>matches(i.name)).length&&<div className="admin-empty"><Users size={24}/>Chưa có khách mời.</div>}</div>}
    {tab==="rsvp"&&<div className="admin-table-wrap"><table><thead><tr><th>Tên khách</th><th>Tham dự</th><th>Số người</th><th>Lời nhắn</th></tr></thead><tbody>{data.rsvps.filter(r=>matches(r.name)).map(r=><tr key={r.id}><td>{r.name}</td><td>{r.attending==="yes"?"Có":"Không"}</td><td>{r.count}</td><td>{r.message||"—"}</td></tr>)}</tbody></table>{!data.rsvps.filter(r=>matches(r.name)).length&&<div className="admin-empty"><Check size={24}/>Chưa có xác nhận.</div>}</div>}
    {tab==="wishes"&&<div className="admin-table-wrap"><table><thead><tr><th>Tên</th><th>Lời chúc</th><th>Trạng thái</th><th>Thao tác</th></tr></thead><tbody>{data.wishes.filter(w=>matches(w.name)).map(w=><tr key={w.id}><td>{w.name}</td><td>{w.message}</td><td>{w.approved?"Đã duyệt":"Chờ duyệt"}</td><td><div className="table-actions"><button disabled={busy} onClick={()=>action("moderate",w.id,!w.approved)}>{w.approved?"Ẩn":"Duyệt"}</button><button disabled={busy} onClick={()=>action("deleteWish",w.id)}>Xóa</button></div></td></tr>)}</tbody></table>{!data.wishes.filter(w=>matches(w.name)).length&&<div className="admin-empty"><Heart size={24}/>Chưa có lời chúc.</div>}</div>}
    </section>
   </div>
  </>}
 </main>
}
