import {z} from "zod";
import type {Rsvp,GuestWish} from "./wedding";
export const invitationSchema=z.object({name:z.string().trim().min(2).max(100),max_guests:z.coerce.number().int().min(1).max(6)});
export const tokenSchema=z.string().regex(/^[a-f0-9]{64}$/);
export type Invitation={id:string;name:string;max_guests:number;active:boolean;created_at:string};
export type InvitationPublic=Pick<Invitation,"name"|"max_guests">;
export type RsvpRow=Rsvp&{id:string;invitation_id:string|null;created_at:string};
export type WishRow=GuestWish&{approved:boolean};
export type AdminData={invitations:Invitation[];rsvps:RsvpRow[];wishes:WishRow[]};
export const emptyData:AdminData={invitations:[],rsvps:[],wishes:[]};
export function invitationUrl(origin:string,token:string){const u=new URL("/",origin);u.searchParams.set("invite",token);return u.toString()}
export function metrics(data:AdminData){
 const answered=new Set(data.rsvps.filter(r=>r.invitation_id).map(r=>r.invitation_id));
 return {invited:data.invitations.filter(i=>i.active).length,confirmed:data.rsvps.filter(r=>r.attending==="yes").length,people:data.rsvps.filter(r=>r.attending==="yes").reduce((n,r)=>n+r.count,0),declined:data.rsvps.filter(r=>r.attending==="no").length,pending:data.invitations.filter(i=>i.active&&!answered.has(i.id)).length,wishes:data.wishes.filter(w=>!w.approved).length}
}
export function csvCell(value:unknown){const s=String(value??"");return '"'+(/^[\s]*[=+@\-\t\r]/.test(s)?"'"+s:s).replaceAll('"','""')+'"'}
export function rsvpCsv(rows:RsvpRow[]){return "\ufeff"+[["Tên","Tham dự","Số người","Lời nhắn","Ngày gửi"],...rows.map(r=>[r.name,r.attending==="yes"?"Có":"Không",r.count,r.message,r.created_at])].map(row=>row.map(csvCell).join(",")).join("\r\n")}
