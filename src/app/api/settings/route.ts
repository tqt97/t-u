import {configured} from "@/lib/storage";
import {getSettings} from "@/lib/studio-server";
export const dynamic="force-dynamic";
export async function GET(){try{return Response.json({mode:configured()?"live":"demo",settings:await getSettings(),captcha:configured()?process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY||"":"",},{headers:{"Cache-Control":"no-store"}})}catch{return Response.json({error:"Không tải được cấu hình."},{status:503,headers:{"Cache-Control":"no-store"}})}}
