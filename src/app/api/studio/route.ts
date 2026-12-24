import {BodyTooLarge,readJson} from "@/lib/request-body";
import {fingerprint} from "@/lib/draft-history";
import {deleteObject} from "@/lib/object-storage";
import {z} from "zod";
import {configured,db} from "@/lib/storage";
import {authorized,authConfigured,createToken,hashToken,sameOrigin} from "@/lib/admin-auth";
import {audit,getSettings} from "@/lib/studio-server";
import {settingsSchema,tableSchema,importSchema,segments} from "@/lib/studio";
export const dynamic="force-dynamic";
const uuid=z.string().uuid();
const schema=z.discriminatedUnion("action",[
 z.object({action:z.literal("publish"),settings:settingsSchema,base:z.string().regex(/^[a-f0-9]{1,8}$/).optional()}),
 z.object({action:z.literal("addTable"),name:z.string(),capacity:z.number()}),
 z.object({action:z.literal("deleteTable"),id:uuid}),
 z.object({action:z.literal("assign"),id:uuid,table_id:uuid.nullable(),segment:z.enum(segments)}),
 z.object({action:z.literal("import"),rows:importSchema}),
 z.object({action:z.literal("moderatePhoto"),id:uuid,approved:z.boolean()}),
 z.object({action:z.literal("deletePhoto"),id:uuid}),
 z.object({action:z.literal("deleteMedia"),id:uuid}),
]);
const reply=(data:unknown,status=200)=>Response.json(data,{status});
export async function GET(){
 if(!configured())return reply({mode:"demo"});
 if(!authConfigured()||!await authorized())return reply({mode:"live",error:"Cần quyền quản trị."},401);
 try{
  const [settings,assets,tables,ops,audits,analytics,invitations]=await Promise.all([getSettings(),db("qu_media?select=id,name,mime,size,wall,approved,caption,created_at&pending=eq.false&order=created_at.desc&limit=100").then(r=>r.json()),db("qu_tables?select=*&order=name").then(r=>r.json()),db("qu_guest_ops?select=*").then(r=>r.json()),db("qu_audit?select=*&order=created_at.desc&limit=150").then(r=>r.json()),db("qu_analytics?select=*&order=created_at.desc&limit=1000").then(r=>r.json()),db("invitations?select=id,name,max_guests,active&order=created_at.desc&limit=1000").then(r=>r.json())]);
  return reply({mode:"live",data:{settings,assets:assets.map((a:{id:string})=>({...a,url:"/api/media/"+a.id})),tables,ops,audit:audits,analytics},invitations});
 }catch{return reply({error:"Không thể tải Studio. Kiểm tra migration v1.2."},503)}
}
export async function POST(req:Request){
 if(!configured())return reply({mode:"demo"});
 if(!sameOrigin(req)||!await authorized())return reply({error:"Thiếu quyền quản trị."},403);
 try{
  const parsed=schema.safeParse(await readJson(req,100_000));if(!parsed.success)return reply({error:"Dữ liệu không hợp lệ."},400);const a=parsed.data;
  if(a.action==="publish"){
   if(a.base&&fingerprint(await getSettings())!==a.base)return reply({error:"Bản xuất bản đã thay đổi. Lưu nháp và tải lại."},409);
   if((/data:|local-media:/).test(JSON.stringify(a.settings)))return reply({error:"Vui lòng tải media vào server trước khi xuất bản."},400);
   await db("qu_settings?on_conflict=id",{method:"POST",headers:{Prefer:"resolution=merge-duplicates"},body:JSON.stringify({id:1,data:a.settings,updated_at:new Date().toISOString()})});
  }
  if(a.action==="addTable"){const data=tableSchema.parse(a);await db("qu_tables",{method:"POST",body:JSON.stringify(data)})}
  if(a.action==="deleteTable")await db("qu_tables?id=eq."+a.id,{method:"DELETE"});
  if(a.action==="assign"){const ok=await (await db("rpc/qu_assign_table",{method:"POST",body:JSON.stringify({p_inv:a.id,p_table:a.table_id,p_segment:a.segment})})).json();if(!ok)return reply({error:"Không tìm thấy khách hoặc bàn đã đầy."},409)}
  if(a.action==="import"){
   const rows=a.rows.map(row=>({id:crypto.randomUUID(),name:row.name,max_guests:row.max_guests,token:createToken(),segment:row.segment}));
   const ok=await (await db("rpc/qu_import_guests",{method:"POST",body:JSON.stringify({p_rows:rows.map(r=>({id:r.id,name:r.name,max_guests:r.max_guests,token_hash:hashToken(r.token),segment:r.segment}))})})).json();
   if(!ok)return reply({error:"Import không hợp lệ."},400);
   await audit("import");return reply({ok:true,links:rows.map(r=>({name:r.name,token:r.token}))});
  }
  if(a.action==="moderatePhoto")await db("qu_media?id=eq."+a.id+"&wall=eq.true",{method:"PATCH",body:JSON.stringify({approved:a.approved})});
  if(a.action==="deleteMedia"){if(JSON.stringify(await getSettings()).includes("/api/media/"+a.id))return reply({error:"Media đang được sử dụng trong thiệp."},409);await remove(a.id,false)}
  if(a.action==="deletePhoto")await remove(a.id,true);
  await audit(a.action);return reply({ok:true});
 }catch(e){if(e instanceof BodyTooLarge)return reply({error:"Dữ liệu quá lớn."},413);if(e instanceof SyntaxError)return reply({error:"Dữ liệu không hợp lệ."},400);return reply({error:"Không thể thực hiện thao tác."},503)}
}

async function remove(id:string,wall:boolean){const path="qu_media?id=eq."+id+"&wall=eq."+wall;const rows=await (await db(path+"&select=storage_path")).json();if(rows[0]?.storage_path)await deleteObject(rows[0].storage_path);await db(path,{method:"DELETE"})}
