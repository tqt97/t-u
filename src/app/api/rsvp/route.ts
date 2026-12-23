import {getSettings} from "@/lib/studio-server";
import {verifyCaptcha} from "@/lib/captcha";
import {rsvpSchema,weddingClosed} from "@/lib/wedding";
import {configured,db} from "@/lib/storage";
import {tokenSchema} from "@/lib/invitations";
import {hashToken,limit,sameOrigin} from "@/lib/admin-auth";
export async function POST(request:Request){
 try{
  const w=await getSettings();
  if(weddingClosed(w.thankYou.enabled,w.thankYou.autoAfterWedding,w.events[1].end))return Response.json({error:"Hôn lễ đã kết thúc."},{status:409});
  if(!sameOrigin(request))return Response.json({error:"Yêu cầu không hợp lệ."},{status:403});
  if(Number(request.headers.get("content-length")||0)>8192)return Response.json({error:"Vượt giới hạn dữ liệu."},{status:413});
  const raw=await request.text();if(raw.length>8192)return Response.json({error:"Vượt giới hạn dữ liệu."},{status:413});
  const body=JSON.parse(raw);const result=rsvpSchema.safeParse(body);
  if(!result.success)return Response.json({error:"Vui lòng kiểm tra lại thông tin."},{status:400});
  const token=body?.token;
  if(token&&!tokenSchema.safeParse(token).success)return Response.json({error:"Thiệp không hợp lệ."},{status:400});
  if(!configured())return Response.json({mode:"demo"});
  if(!await verifyCaptcha(body.captcha))return Response.json({error:"Vui lòng xác minh CAPTCHA."},{status:403});
  if(!await limit(request,"rsvp",12))return Response.json({error:"Vui lòng thử lại sau."},{status:429});
  if(token){
   const res=await db("rpc/qu_invite_rsvp",{method:"POST",body:JSON.stringify({p_hash:hashToken(token),p_attending:result.data.attending,p_count:result.data.count,p_message:result.data.message})});
   if(await res.json()!==true)return Response.json({error:"Thiệp không hợp lệ hoặc vượt số khách."},{status:403});
  }else{
   if(process.env.REQUIRE_INVITE==="true")return Response.json({error:"Cần đường dẫn thiệp riêng để xác nhận."},{status:403});
   await db("rsvps",{method:"POST",body:JSON.stringify(result.data)});
  }
  return Response.json({mode:"live"},{status:201});
 }catch(e){return Response.json({error:e instanceof SyntaxError?"Dữ liệu không hợp lệ.":"Không thể gửi lúc này."},{status:e instanceof SyntaxError?400:503})}
}
