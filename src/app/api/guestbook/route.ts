import {verifyCaptcha} from "@/lib/captcha";
import {wishSchema} from "@/lib/wedding";
import {limit,sameOrigin} from "@/lib/admin-auth";
import {configured,db} from "@/lib/storage";
export async function GET(){
  if(!configured()) return Response.json({mode:"demo",wishes:[]});
  try{
    const response=await db("wishes?select=id,name,message,created_at&approved=eq.true&order=created_at.desc&limit=30");
    return Response.json({mode:"live",wishes:await response.json()});
  }catch{return Response.json({error:"Không thể tải lời chúc."},{status:503});}
}
export async function POST(request:Request){
  try{
    if(!sameOrigin(request))return Response.json({error:"Yêu cầu không hợp lệ."},{status:403});
    if(Number(request.headers.get("content-length")||0)>8192) return Response.json({error:"Vượt giới hạn dữ liệu."},{status:413});
    const raw=await request.text();
    if(raw.length>8192) return Response.json({error:"Vượt giới hạn dữ liệu."},{status:413});
    const result=wishSchema.safeParse(JSON.parse(raw));
    if(!result.success) return Response.json({error:"Vui lòng nhập lời chúc hợp lệ."},{status:400});
    if(!configured()) return Response.json({mode:"demo"});
    if(!await verifyCaptcha(JSON.parse(raw).captcha))return Response.json({error:"Vui lòng xác minh CAPTCHA."},{status:403});
    if(!await limit(request,"wish",12))return Response.json({error:"Vui lòng thử lại sau."},{status:429});
    await db("wishes",{method:"POST",body:JSON.stringify(result.data)});
    return Response.json({mode:"live"},{status:201});
  }catch(e){return Response.json({error:e instanceof SyntaxError?"Dữ liệu không hợp lệ.":"Không thể gửi lúc này."},{status:e instanceof SyntaxError?400:503});}
}
