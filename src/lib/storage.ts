import "server-only";
export const configured=()=>process.env.WEDDING_MODE==="production";
export async function db(path:string,init:RequestInit={}) {
  const url=process.env.SUPABASE_URL;
  const key=process.env.SUPABASE_SERVICE_ROLE_KEY;
  if(!url||!key) throw new Error("Database not configured");
  const response=await fetch(url.replace(/\/$/,"")+"/rest/v1/"+path,{
    ...init,cache:"no-store",headers:{apikey:key,Authorization:"Bearer "+key,"Content-Type":"application/json",...init.headers}
  });
  if (!response.ok) throw new Error("Database request failed");
  return response;
}
