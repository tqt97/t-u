import {BodyTooLarge,readJson} from "@/lib/request-body";
import {z} from "zod";
import {configured,db} from "@/lib/storage";
import {authorized,sameOrigin,limit} from "@/lib/admin-auth";
import {signUpload,inspectObject,mediaTypes} from "@/lib/object-storage";
import {audit} from "@/lib/studio-server";
const shape=z.discriminatedUnion("action",[
 z.object({action:z.literal("prepare"),name:z.string().trim().min(1).max(100),mime:z.enum(mediaTypes),size:z.number().int().min(1).max(100_000_000)}),
 z.object({action:z.literal("finalize"),id:z.string().uuid()}),
]);
export async function POST(req:Request){
 if(!configured())return Response.json({error:"Local upload uses IndexedDB."},{status:400});
 if(!sameOrigin(req)||!await authorized())return Response.json({error:"Cần quyền quản trị."},{status:403});
 try{
  if(!await limit(req,"media-upload",30))return Response.json({error:"Quá nhiều yêu cầu."},{status:429});
  const parsed=shape.safeParse(await readJson(req,4096));if(!parsed.success)return Response.json({error:"File không hợp lệ."},{status:400});const a=parsed.data;
  if(a.action==="prepare"){
   const id=crypto.randomUUID();
   const url=await signUpload(id);
   await db("qu_media",{method:"POST",body:JSON.stringify({id,name:a.name,mime:a.mime,size:a.size,content:"",storage_path:id,pending:true,approved:false,wall:false})});
   return Response.json({id,url});
  }
  const rows=await (await db("qu_media?id=eq."+a.id+"&pending=eq.true&wall=eq.false&select=id,size,mime,storage_path")).json();const row=rows[0];
  if(!row||row.storage_path!==a.id)return Response.json({error:"Upload không tồn tại."},{status:404});
  const info=await inspectObject(a.id);
  if(!info||Number(info.size)!==row.size||info.mimetype!==row.mime)return Response.json({error:"Dung lượng hoặc định dạng file không khớp."},{status:409});
  await db("qu_media?id=eq."+a.id+"&pending=eq.true",{method:"PATCH",body:JSON.stringify({pending:false,approved:true})});await audit("media.upload");
  return Response.json({ok:true},{status:201});
 }catch(e){if(e instanceof BodyTooLarge)return Response.json({error:"Dữ liệu quá lớn."},{status:413});if(e instanceof SyntaxError)return Response.json({error:"Dữ liệu không hợp lệ."},{status:400});return Response.json({error:"Không thể tải media. Kiểm tra bucket và giới hạn Supabase."},{status:503})}
}
