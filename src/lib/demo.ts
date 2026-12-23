import {emptyData,type AdminData,type Invitation,type RsvpRow,type WishRow} from "./invitations";
import type {Rsvp} from "./wedding";
const key="qu-admin-v11";
type DemoData=AdminData&{tokens:Record<string,string>};
export function demoData():DemoData{
 try{
  const raw=localStorage.getItem(key);
  if(raw)return JSON.parse(raw);
  const r=JSON.parse(localStorage.getItem("qu-rsvp-v1")||"null");
  const wishes=JSON.parse(localStorage.getItem("qu-wishes-v1")||"[]");
  return {...emptyData,tokens:{},rsvps:r?[{...r,id:crypto.randomUUID(),invitation_id:null,created_at:new Date().toISOString()}]:[],wishes:wishes.map((w:WishRow)=>({...w,approved:true}))};
 }catch{return {...emptyData,tokens:{}}}
}
export function saveDemo(data:DemoData){localStorage.setItem(key,JSON.stringify(data))}
export function newDemoInvitation(name:string,max_guests:number){
 const data=demoData();const id=crypto.randomUUID();const token=Array.from(crypto.getRandomValues(new Uint8Array(32)),b=>b.toString(16).padStart(2,"0")).join("");
 const row:Invitation={id,name,max_guests,active:true,created_at:new Date().toISOString()};
 data.invitations.unshift(row);data.tokens[id]=token;saveDemo(data);return token;
}
export function findDemoInvite(token:string){const data=demoData();return data.invitations.find(i=>i.active&&data.tokens[i.id]===token)}
export function addDemoRsvp(rsvp:Rsvp,token?:string){
 const data=demoData();const invite=token?findDemoInvite(token):undefined;
 if(token&&(!invite||rsvp.count>invite.max_guests))throw new Error("Thiệp không hợp lệ hoặc vượt số khách.");
 const row:RsvpRow={...rsvp,name:invite?.name??rsvp.name,id:crypto.randomUUID(),invitation_id:invite?.id??null,created_at:new Date().toISOString()};
 data.rsvps=[row,...data.rsvps.filter(r=>!invite||r.invitation_id!==invite.id)];saveDemo(data);
}
export function addDemoWish(wish:WishRow){const data=demoData();data.wishes.unshift(wish);saveDemo(data)}
