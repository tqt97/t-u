import {configured,db} from "@/lib/storage";
import {signDownload} from "@/lib/object-storage";
import {authorized} from "@/lib/admin-auth";
export async function GET(req:Request,{params}:{params:Promise<{id:string}>}){
 const {id}=await params;if(!configured()||!/^[a-f0-9-]{36}$/.test(id))return new Response(null,{status:404});
 try{
  const rows=await (await db("qu_media?id=eq."+id+"&select=mime,content,approved,storage_path,pending")).json();const row=rows[0];if(!row||row.pending||!row.approved&&!await authorized())return new Response(null,{status:404});
  if(row.storage_path)return new Response(null,{status:307,headers:{Location:await signDownload(row.storage_path),"Cache-Control":"no-store"}});
  const data=Buffer.from(row.content,"base64");const headers={"Content-Type":row.mime,"Cache-Control":"no-store","X-Content-Type-Options":"nosniff","Accept-Ranges":"bytes"};
  const range=req.headers.get("range");
  if(range){const match=/^bytes=(\d+)-(\d*)$/.exec(range);if(!match)return new Response(null,{status:416,headers:{"Content-Range":"bytes */"+data.length}});const start=Number(match[1]),end=Math.min(match[2]?Number(match[2]):data.length-1,data.length-1);if(start>end)return new Response(null,{status:416});return new Response(new Uint8Array(data.subarray(start,end+1)),{status:206,headers:{...headers,"Content-Range":`bytes ${start}-${end}/${data.length}`,"Content-Length":String(end-start+1)}})}
  return new Response(new Uint8Array(data),{headers:{...headers,"Content-Length":String(data.length)}});
 }catch{return new Response(null,{status:503})}
}
