import {z} from "zod";
import {configured,db} from "@/lib/storage";
import {limit,sameOrigin} from "@/lib/admin-auth";
import {getSettings} from "@/lib/studio-server";
const schema=z.object({event:z.enum(["view","open","LCP","CLS","INP","FCP","TTFB"]),value:z.number().finite().min(0).max(120000)});
export async function POST(req:Request){
 if(!configured())return Response.json({mode:"demo"});
 try{if(!sameOrigin(req)||!await limit(req,"analytics",60))return Response.json({ok:false},{status:429});if(!(await getSettings()).analytics)return Response.json({ok:false});const p=schema.safeParse(await req.json());if(!p.success)return Response.json({ok:false},{status:400});await db("qu_analytics",{method:"POST",body:JSON.stringify(p.data)});return Response.json({ok:true})}catch{return Response.json({ok:false},{status:503})}
}
