import {z} from "zod";

export const rsvpSchema = z.object({
  name:z.string().trim().min(2).max(100),
  attending:z.enum(["yes","no"]),
  count:z.coerce.number().int().min(0).max(6),
  message:z.string().trim().max(500).default(""),
}).refine(v=>v.attending==="yes"?v.count>=1:v.count===0,{message:"Số khách không hợp lệ",path:["count"]});
export const wishSchema=z.object({name:z.string().trim().min(2).max(100),message:z.string().trim().min(3).max(500)});
export type Rsvp=z.infer<typeof rsvpSchema>;
export type Wish=z.infer<typeof wishSchema>;
export type GuestWish=Wish & {id:string; created_at:string};

export function countdown(target:string, now:number) {
  const seconds=Math.max(0,Math.floor((Date.parse(target)-now)/1000));
  return {days:Math.floor(seconds/86400),hours:Math.floor(seconds/3600)%24,minutes:Math.floor(seconds/60)%60,seconds:seconds%60};
}
export function calendarUrl(title:string,start:string,end:string,location:string) {
  const format=(s:string)=>new Date(s).toISOString().replace(/[-:]/g,"").replace(/\.\d{3}/,"");
  return "https://calendar.google.com/calendar/render?"+new URLSearchParams({action:"TEMPLATE",text:title,dates:format(start)+"/"+format(end),location}).toString();
}
export function guestName(value:string|null) {
  return value?.trim().slice(0,100)||"Bạn & gia đình";
}

export function weddingClosed(enabled:boolean,autoAfter:boolean,end:string,now=Date.now()){
 return enabled||(autoAfter&&now>=Date.parse(end));
}
