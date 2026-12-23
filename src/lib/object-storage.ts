import "server-only";
const bucket="tu-wedding-media";
export const mediaTypes=["image/jpeg","image/png","image/webp","video/mp4","audio/mpeg","audio/mp4"] as const;
const base=()=>{if(!process.env.SUPABASE_URL)throw Error("Storage not configured");return process.env.SUPABASE_URL.replace(/\/$/,"")+"/storage/v1"};
export async function objectRequest(path:string,init:RequestInit={}){
 const key=process.env.SUPABASE_SERVICE_ROLE_KEY;if(!key)throw Error("Storage not configured");
 const r=await fetch(base()+path,{...init,cache:"no-store",headers:{apikey:key,Authorization:"Bearer "+key,"Content-Type":"application/json",...init.headers}});if(!r.ok)throw Error("Storage request failed");return r
}
const objectPath=(id:string)=>bucket+"/"+id;
export async function signUpload(id:string){const body=await (await objectRequest("/object/upload/sign/"+objectPath(id),{method:"POST",body:"{}"})).json();return base()+body.url}
export async function signDownload(id:string){const body=await (await objectRequest("/object/sign/"+objectPath(id),{method:"POST",body:JSON.stringify({expiresIn:300})})).json();return base()+body.signedURL}
export async function uploadObject(id:string,buffer:Uint8Array,mime:string){await objectRequest("/object/"+objectPath(id),{method:"POST",headers:{"Content-Type":mime,"x-upsert":"false"},body:new Blob([new Uint8Array(buffer)])})}
export async function inspectObject(id:string){
 const rows=await (await objectRequest("/object/list/"+bucket,{method:"POST",body:JSON.stringify({prefix:"",search:id,limit:5})})).json();
 return rows.find((r:{name:string})=>r.name===id)?.metadata as {size?:number;mimetype?:string}|undefined;
}
export async function deleteObject(id:string){await objectRequest("/object/"+bucket,{method:"DELETE",body:JSON.stringify({prefixes:[id]})})}
