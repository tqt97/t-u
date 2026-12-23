import {configured,db} from "@/lib/storage";
import {authorized,hashToken,limit,sameOrigin} from "@/lib/admin-auth";
import {tokenSchema} from "@/lib/invitations";
import {audit,getSettings} from "@/lib/studio-server";
import {verifyCaptcha} from "@/lib/captcha";
import {uploadObject} from "@/lib/object-storage";
import sharp from "sharp";
export const dynamic="force-dynamic";
export async function GET(){
 if(!configured())return Response.json({mode:"demo",assets:[]});
 try{const rows=await (await db("qu_media?select=id,name,mime,size,wall,approved,caption,created_at&wall=eq.true&approved=eq.true&pending=eq.false&order=created_at.desc&limit=50")).json();return Response.json({mode:"live",assets:rows.map((r:{id:string})=>({...r,url:"/api/media/"+r.id}))})}catch{return Response.json({error:"Không tải được album."},{status:503})}
}
export async function POST(req:Request){
 if(!configured())return Response.json({mode:"demo"});
 if(!sameOrigin(req))return Response.json({error:"Yêu cầu không hợp lệ."},{status:403});
 try{
  if(Number(req.headers.get("content-length")||0)>2_100_000)return Response.json({error:"File quá lớn."},{status:413});
  const form=await req.formData(),file=form.get("file"),wall=form.get("wall")==="true",caption=String(form.get("caption")||"").slice(0,150);
  if(!(file instanceof File)||!file.size||file.size>2_000_000)return Response.json({error:"Chọn file tối đa 2 MB."},{status:400});
  if(wall){
   if(!(await getSettings()).photoWall||!await limit(req,"photo",5)||!await verifyCaptcha(form.get("captcha")))return Response.json({error:"Không thể nhận ảnh lúc này."},{status:429});
   const token=tokenSchema.safeParse(form.get("token"));if(!token.success)return Response.json({error:"Cần thiệp riêng để gửi ảnh."},{status:403});
   const rows=await (await db("invitations?select=id&active=eq.true&token_hash=eq."+hashToken(token.data))).json();if(!rows.length)return Response.json({error:"Thiệp không hợp lệ."},{status:403});
  }else if(!await authorized())return Response.json({error:"Cần quyền quản trị."},{status:403});
  let buffer=Buffer.from(await file.arrayBuffer()),mime=file.type;
  if(["image/jpeg","image/png","image/webp"].includes(mime)){
   const output=await sharp(buffer,{limitInputPixels:24_000_000}).rotate().resize({width:1600,height:1600,fit:"inside",withoutEnlargement:true}).webp({quality:83}).toBuffer();buffer=Buffer.from(output);mime="image/webp";
  }else if(wall||!((mime==="video/mp4"||mime==="audio/mp4")&&buffer.subarray(4,8).toString()==="ftyp"||mime==="audio/mpeg"&&(buffer.subarray(0,3).toString()==="ID3"||buffer[0]===255&&(buffer[1]&224)===224)))return Response.json({error:"Định dạng không hỗ trợ."},{status:400});
  if(buffer.length>2_000_000)return Response.json({error:"File quá lớn sau xử lý."},{status:413});
  const id=crypto.randomUUID(),row={id,name:file.name.slice(0,100),mime,size:buffer.length,wall,approved:!wall,caption,created_at:new Date().toISOString()};
  await uploadObject(id,buffer,mime);
  await db("qu_media",{method:"POST",body:JSON.stringify({...row,content:"",storage_path:id})});
  await audit(wall?"photo.submit":"media.upload",wall?"guest":"owner");return Response.json({asset:{...row,url:"/api/media/"+id}},{status:201});
 }catch{return Response.json({error:"Ảnh hoặc media không hợp lệ."},{status:400})}
}
