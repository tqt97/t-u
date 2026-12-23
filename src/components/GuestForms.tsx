"use client";
import {Captcha} from "./StudioSupport";
import {useEffect,useState,type FormEvent} from "react";
import {Heart, Send, Check} from "lucide-react";
import {motion,useReducedMotion} from "motion/react";
import {demoData,addDemoRsvp,addDemoWish} from "@/lib/demo";
import {rsvpSchema,wishSchema,type GuestWish} from "@/lib/wedding";

async function submit(path:string,body:unknown){
  const res=await fetch(path,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});
  const data=await res.json();
  if(!res.ok) throw new Error(data.error||"Gửi thất bại.");
  return data as {mode:"demo"|"live"};
}
export function GuestForms({guest,token,maxGuests=6,invalid=false,closed=false}:{guest:string;token?:string;maxGuests?:number;invalid?:boolean;closed?:boolean}){
 const [rsvpCaptcha,setRsvpCaptcha]=useState(""),[wishCaptcha,setWishCaptcha]=useState("");
 const [attending,setAttending]=useState("yes");
 const [wishes,setWishes]=useState<GuestWish[]>([]);
 const [rsvpStatus,setRsvpStatus]=useState("");
 const [wishStatus,setWishStatus]=useState("");
 const [rsvpBusy,setRsvpBusy]=useState(false);
 const [wishBusy,setWishBusy]=useState(false);
 const [mode,setMode]=useState<"demo"|"live"|null>(null);
 const reduced=useReducedMotion();
 useEffect(()=>{
   let active=true;
   fetch("/api/guestbook").then(r=>{if(!r.ok)throw new Error();return r.json()}).then(data=>{
      if(!active)return;
      setMode(data.mode);setWishes(data.mode==="demo"?demoData().wishes.filter(w=>w.approved):data.wishes);
   }).catch(()=>{if(active)setWishStatus("Không thể tải lời chúc. Vui lòng thử lại sau.")});
   return()=>{active=false};
 },[]);
 async function sendRsvp(e:FormEvent<HTMLFormElement>){
   e.preventDefault();const form=e.currentTarget;const data=Object.fromEntries(new FormData(form));
   const result=rsvpSchema.safeParse({...data,attending,count:attending==="no"?0:data.count});
   if(!result.success){setRsvpStatus("Vui lòng kiểm tra lại thông tin.");return;}
   setRsvpBusy(true);setRsvpStatus("");
   try{
     const response=await submit("/api/rsvp",{...result.data,token,captcha:rsvpCaptcha});
     if(response.mode==="demo")addDemoRsvp(result.data,token);
     setRsvpStatus(response.mode==="demo"?"Đã lưu xác nhận trên thiết bị (demo).":"Cảm ơn bạn! Xác nhận đã được gửi.");
   }catch(e){setRsvpStatus(e instanceof Error?e.message:"Không thể gửi.");}
   finally{setRsvpBusy(false);}
 }
 async function sendWish(e:FormEvent<HTMLFormElement>){
   e.preventDefault();const form=e.currentTarget;
   const result=wishSchema.safeParse(Object.fromEntries(new FormData(form)));
   if(!result.success){setWishStatus("Vui lòng điền tên và lời chúc.");return;}
   setWishBusy(true);setWishStatus("");
   try{
     const response=await submit("/api/guestbook",{...result.data,captcha:wishCaptcha});
     if(response.mode==="demo"){
       addDemoWish({...result.data,id:crypto.randomUUID(),created_at:new Date().toISOString(),approved:true});setWishes(demoData().wishes.filter(w=>w.approved));
     }
     form.reset();setWishStatus(response.mode==="demo"?"Lời chúc được lưu trên thiết bị (demo).":"Lời chúc đã gửi và đang chờ duyệt.");
   }catch(e){setWishStatus(e instanceof Error?e.message:"Không thể gửi.");}
   finally{setWishBusy(false);}
 }
 return <div className="forms-grid">
   <form className="form-card" onSubmit={sendRsvp}>
    <span className="eyebrow">RSVP</span><h3>Xác nhận tham dự</h3>
    <p>Chúng mình mong được đón tiếp bạn trong ngày đặc biệt.</p>
    <label>Họ và tên<input name="name" required minLength={2} maxLength={100} defaultValue={guest==="Bạn & gia đình"?"":guest} readOnly={Boolean(token&&!invalid)} placeholder="Tên của bạn"/></label>
    <fieldset><legend>Bạn sẽ tham dự chứ?</legend><div className="choice-row">
      <label className={attending==="yes"?"choice selected":"choice"}><input type="radio" name="attending" value="yes" checked={attending==="yes"} onChange={()=>setAttending("yes")}/>Có, mình sẽ đến</label>
      <label className={attending==="no"?"choice selected":"choice"}><input type="radio" name="attending" value="no" checked={attending==="no"} onChange={()=>setAttending("no")}/>Rất tiếc, không thể</label>
    </div></fieldset>
    {attending==="yes"&&<label>Số người tham dự<select name="count" defaultValue="1">{Array.from({length:maxGuests},(_,i)=>i+1).map(n=><option key={n} value={n}>{n} người</option>)}</select></label>}
    <label>Lời nhắn (không bắt buộc)<textarea name="message" maxLength={500} rows={3} placeholder="Một lời nhắn dành cho chúng mình..."/></label>
    <Captcha onToken={setRsvpCaptcha}/><button className="button dark" disabled={rsvpBusy||invalid||closed} type="submit">{rsvpBusy?"Đang gửi...":"Gửi xác nhận"}<Check size={16}/></button>
    <div className="status" role="status">{invalid?"Thiệp riêng không hợp lệ. Vui lòng liên hệ cô dâu chú rể.":closed?"Hôn lễ đã kết thúc. Cảm ơn bạn!":rsvpStatus}</div>
   </form>
   <div className="form-card guestbook">
     <span className="eyebrow">GUESTBOOK</span><h3>Gửi lời yêu thương</h3>
     <p>Hãy để lại một lời chúc cho hành trình mới của chúng mình.</p>
     <form onSubmit={sendWish}>
       <label>Họ và tên<input name="name" required minLength={2} maxLength={100} placeholder="Tên của bạn"/></label>
       <label>Lời chúc<textarea name="message" required minLength={3} maxLength={500} rows={4} placeholder="Chúc hai bạn..."/></label>
       <Captcha onToken={setWishCaptcha}/><button className="button outline" type="submit" disabled={wishBusy}>{wishBusy?"Đang gửi...":"Gửi lời chúc"}<Send size={15}/></button>
     </form>
     <div className="status" role="status">{wishStatus}</div>
     {mode==="demo"&&<small className="demo-note">Chế độ demo: dữ liệu chỉ lưu trên trình duyệt này.</small>}
     <div className="wish-list" aria-label="Lời chúc">
       {wishes.length===0?<div className="empty-wishes"><Heart size={20}/><span>Hãy là người đầu tiên để lại lời chúc.</span></div>:wishes.map(w=><motion.blockquote initial={reduced?false:{opacity:0,y:6}} animate={{opacity:1,y:0}} key={w.id}><p>“{w.message}”</p><cite>— {w.name}</cite></motion.blockquote>)}
     </div>
   </div>
 </div>;
}
