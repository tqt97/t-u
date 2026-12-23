import {z} from "zod";
import {configured,db} from "@/lib/storage";
import {authConfigured,hashToken,limit,sameOrigin,sessionRole,startSession,endSession,validStaffPassword,validPassword} from "@/lib/admin-auth";
import {tokenSchema} from "@/lib/invitations";
import {audit} from "@/lib/studio-server";
export async function GET(){return Response.json({mode:configured()?"live":"demo",role:configured()?await sessionRole():"owner"})}
export async function POST(req:Request){
 if(!configured())return Response.json({mode:"demo"});
 if(!sameOrigin(req)||!authConfigured())return Response.json({error:"Không thể xác thực."},{status:403});
 try{
  const body=await req.json();
  if(body.action==="login"){
   if(!await limit(req,"staff-login",5)||typeof body.password!=="string"||body.password.length>512)return Response.json({error:"Đăng nhập thất bại."},{status:403});
   const role=validPassword(body.password)?"owner":validStaffPassword(body.password)?"staff":null;if(!role)return Response.json({error:"Mật khẩu không đúng."},{status:401});
   await startSession(role);await audit("login",role);return Response.json({role});
  }
  if(body.action==="logout"){await endSession();return Response.json({ok:true})}
  const role=await sessionRole();if(!role)return Response.json({error:"Cần đăng nhập."},{status:401});
  const parsed=z.object({token:tokenSchema,count:z.number().int().min(1).max(6)}).safeParse(body);if(!parsed.success)return Response.json({error:"QR hoặc số khách không hợp lệ."},{status:400});
  const result=await (await db("rpc/qu_checkin",{method:"POST",body:JSON.stringify({p_hash:hashToken(parsed.data.token),p_count:parsed.data.count})})).json();if(result.ok)await audit("checkin",role);return Response.json(result,{status:result.ok?200:409});
 }catch{return Response.json({error:"Không thể check-in."},{status:503})}
}
