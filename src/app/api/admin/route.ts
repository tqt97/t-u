import {BodyTooLarge,readJson} from "@/lib/request-body";
import {audit} from "@/lib/studio-server";
import {z} from "zod";
import {configured,db} from "@/lib/storage";
import {authConfigured,authorized,createToken,endSession,hashToken,limit,sameOrigin,startSession,validPassword} from "@/lib/admin-auth";
import {invitationSchema} from "@/lib/invitations";
export const dynamic="force-dynamic";
const actions=z.discriminatedUnion("action",[
 z.object({action:z.literal("login"),password:z.string().max(512)}),
 z.object({action:z.literal("logout")}),
 z.object({action:z.literal("create"),name:z.string(),max_guests:z.number()}),
 z.object({action:z.literal("revoke"),id:z.string().uuid()}),
 z.object({action:z.literal("rotate"),id:z.string().uuid()}),
 z.object({action:z.literal("moderate"),id:z.string().uuid(),approved:z.boolean()}),
 z.object({action:z.literal("deleteWish"),id:z.string().uuid()}),
]);
const reply=(data:unknown,status=200)=>Response.json(data,{status,headers:{"Cache-Control":"no-store"}});
export async function GET(){
 if(!configured())return reply({mode:"demo"});
 if(!authConfigured())return reply({mode:"live",error:"Chưa cấu hình khóa quản trị."},503);
 if(!await authorized())return reply({mode:"live",error:"Cần đăng nhập."},401);
 try{
  const [invitations,rsvps,wishes]=await Promise.all([
   db("invitations?select=id,name,max_guests,active,created_at&order=created_at.desc&limit=1000").then(r=>r.json()),
   db("rsvps?select=id,name,attending,count,message,invitation_id,created_at&order=created_at.desc&limit=1000").then(r=>r.json()),
   db("wishes?select=id,name,message,approved,created_at&order=created_at.desc&limit=1000").then(r=>r.json())
  ]);
  return reply({mode:"live",data:{invitations,rsvps,wishes}});
 }catch{return reply({error:"Không thể tải dữ liệu."},503)}
}
export async function POST(req:Request){
 if(!configured())return reply({mode:"demo"});
 if(!sameOrigin(req))return reply({error:"Yêu cầu không hợp lệ."},403);
 if(!authConfigured())return reply({error:"Chưa cấu hình khóa quản trị."},503);
 try{
  const parsed=actions.safeParse(await readJson(req,8192));if(!parsed.success)return reply({error:"Dữ liệu không hợp lệ."},400);
  const body=parsed.data;
  if(body.action==="login"){
   if(!await limit(req,"admin-login",5))return reply({error:"Quá nhiều lần thử. Hãy đợi đến phút tiếp theo."},429);
   if(!validPassword(body.password))return reply({error:"Mật khẩu không đúng."},401);
   await startSession();await audit("login");return reply({ok:true});
  }
  if(body.action==="logout"){await endSession();return reply({ok:true})}
  if(!await authorized())return reply({error:"Cần đăng nhập."},401);
  if(body.action==="create"){
   const invite=invitationSchema.safeParse(body);if(!invite.success)return reply({error:"Tên hoặc số khách không hợp lệ."},400);
   const token=createToken();
   await db("invitations",{method:"POST",body:JSON.stringify({...invite.data,token_hash:hashToken(token)})});await audit("invite.create");return reply({ok:true,token},201);
  }
  if(body.action==="rotate"){
   const token=createToken();
   const rows=await (await db("invitations?id=eq."+body.id,{method:"PATCH",headers:{Prefer:"return=representation"},body:JSON.stringify({token_hash:hashToken(token),active:true})})).json();
   if(!rows.length)return reply({error:"Không tìm thấy khách mời."},404);
   await audit("invite.rotate");return reply({ok:true,token});
  }
  if(body.action==="revoke")await db("invitations?id=eq."+body.id,{method:"PATCH",body:JSON.stringify({active:false})});
  if(body.action==="moderate")await db("wishes?id=eq."+body.id,{method:"PATCH",body:JSON.stringify({approved:body.approved})});
  if(body.action==="deleteWish")await db("wishes?id=eq."+body.id,{method:"DELETE"});
  await audit(body.action);return reply({ok:true});
 }catch(e){if(e instanceof BodyTooLarge)return reply({error:"Dữ liệu quá lớn."},413);return reply({error:e instanceof SyntaxError?"Dữ liệu không hợp lệ.":"Không thể thực hiện yêu cầu."},e instanceof SyntaxError?400:503)}
}
