import "server-only";
import {createHash,createHmac,randomBytes,timingSafeEqual} from "node:crypto";
import {cookies} from "next/headers";
import {configured,db} from "./storage";
const COOKIE="qu_admin";
export const hashToken=(token:string)=>createHash("sha256").update(token).digest("hex");
export const createToken=()=>randomBytes(32).toString("hex");
export const authConfigured=()=>Boolean(process.env.ADMIN_PASSWORD&&process.env.ADMIN_PASSWORD.length>=16&&process.env.ADMIN_SESSION_SECRET&&process.env.ADMIN_SESSION_SECRET.length>=32);
function sign(value:string){return createHmac("sha256",process.env.ADMIN_SESSION_SECRET||"").update(value).digest("hex")}
function equal(a:string,b:string){const aa=Buffer.from(a),bb=Buffer.from(b);return aa.length===bb.length&&timingSafeEqual(aa,bb)}
export function validPassword(password:string){return authConfigured()&&equal(hashToken(password),hashToken(process.env.ADMIN_PASSWORD!))}
export function validStaffPassword(password:string){return authConfigured()&&Boolean(process.env.STAFF_PASSWORD&&process.env.STAFF_PASSWORD.length>=16)&&equal(hashToken(password),hashToken(process.env.STAFF_PASSWORD!))}
export async function startSession(role:"owner"|"staff"="owner"){
 const value=String(Date.now()+8*3600000)+"."+createToken()+"."+role;
 (await cookies()).set(COOKIE,value+"."+sign(value),{httpOnly:true,sameSite:"strict",secure:process.env.NODE_ENV==="production"&&process.env.SITE_URL?.startsWith("https://")!==false,path:"/",maxAge:8*3600});
}
export async function endSession(){(await cookies()).delete(COOKIE)}
export async function sessionRole():Promise<"owner"|"staff"|null>{
 if(!authConfigured())return null;
 const raw=(await cookies()).get(COOKIE)?.value;if(!raw)return null;
 const [expires,nonce,role,signature,...rest]=raw.split(".");
 if(rest.length||!nonce||!signature||!/^\d{13}$/.test(expires)||Number(expires)<=Date.now()||(role!=="owner"&&role!=="staff"))return null;
 return equal(sign(expires+"."+nonce+"."+role),signature)?role:null;
}
export async function authorized(){return await sessionRole()==="owner"}
export function sameOrigin(req:Request){
 const origin=req.headers.get("origin");
 if(req.headers.get("sec-fetch-site")==="cross-site")return false;
 if(!origin)return true;
 if(origin===new URL(req.url).origin||origin===process.env.SITE_URL?.replace(/\/$/,""))return true;
 // Next may normalize the request URL to localhost behind a proxy.
 try{const u=new URL(origin);return (u.protocol==="https:"||u.protocol==="http:")&&u.host===req.headers.get("host")&&req.headers.get("sec-fetch-site")==="same-origin"}catch{return false}
}
export async function limit(req:Request,action:string,max:number){
 if(!configured())return true;
 const ip=req.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim()||req.headers.get("x-forwarded-for")?.split(",")[0]?.trim()||"unknown";
 const result=await db("rpc/qu_rate_limit",{method:"POST",body:JSON.stringify({p_key:hashToken(action+":"+ip),p_limit:max})});
 return (await result.json())===true;
}
