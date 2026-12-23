import {configured,db} from "@/lib/storage";
import {tokenSchema} from "@/lib/invitations";
import {hashToken,limit} from "@/lib/admin-auth";
export const dynamic="force-dynamic";
export async function GET(request:Request){
 const token=tokenSchema.safeParse(new URL(request.url).searchParams.get("token"));
 if(!token.success)return Response.json({error:"Thiệp không hợp lệ."},{status:400});
 if(!configured())return Response.json({mode:"demo"});
 try{
  if(!await limit(request,"invite",60))return Response.json({error:"Vui lòng thử lại sau."},{status:429});
  const rows=await (await db("invitations?select=name,max_guests&active=eq.true&token_hash=eq."+hashToken(token.data))).json();
  if(!rows.length)return Response.json({error:"Thiệp không tồn tại hoặc đã thu hồi."},{status:404});
  return Response.json({mode:"live",invitation:rows[0]},{headers:{"Cache-Control":"no-store"}});
 }catch{return Response.json({error:"Không thể kiểm tra thiệp."},{status:503})}
}
