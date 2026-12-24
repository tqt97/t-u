import {putMedia,removeMedia,MAX_LOCAL_MEDIA,MAX_WALL_MEDIA} from "./local-media";
import {defaultStudio,upgradeSettings,type StudioData,type Settings,type Asset} from "./studio";
const key="qu-studio-v12";
export function studioDemo():StudioData{try{const raw=localStorage.getItem(key);if(!raw)return defaultStudio();const d=JSON.parse(raw);return {...defaultStudio(),...d,settings:upgradeSettings(d.settings),assets:Array.isArray(d.assets)?d.assets:[],tables:Array.isArray(d.tables)?d.tables:[],ops:Array.isArray(d.ops)?d.ops:[],audit:Array.isArray(d.audit)?d.audit:[],analytics:Array.isArray(d.analytics)?d.analytics:[]}}catch{return defaultStudio()}}
export function saveStudio(d:StudioData){localStorage.setItem(key,JSON.stringify(d))}
export function demoSettings():Settings{return studioDemo().settings}
export function logDemo(d:StudioData,action:string,role="owner"){d.audit=[{id:crypto.randomUUID(),action,role,created_at:new Date().toISOString()},...d.audit].slice(0,150)}
export async function loadSettings():Promise<Settings>{const res=await fetch("/api/settings",{cache:"no-store",signal:AbortSignal.timeout(5000)});if(!res.ok)throw Error("Không tải được cấu hình.");const data=await res.json();return data.mode==="demo"?demoSettings():upgradeSettings(data.settings)}
export async function fileData(file:File){return new Promise<string>((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(String(r.result));r.onerror=reject;r.readAsDataURL(file)})}
export async function localUpload(file:File,wall:boolean,caption:string):Promise<Asset>{
 if(file.size>(wall?MAX_WALL_MEDIA:MAX_LOCAL_MEDIA)||!["image/jpeg","image/png","image/webp","video/mp4","audio/mpeg","audio/mp4"].includes(file.type)||wall&&!file.type.startsWith("image/"))throw Error("File không hợp lệ hoặc vượt giới hạn dung lượng.");
 const id=crypto.randomUUID();await putMedia(id,file);const d=studioDemo();const asset:Asset={id,name:file.name.slice(0,100),mime:file.type,size:file.size,url:"local-media:"+id,wall,approved:!wall,caption,created_at:new Date().toISOString()};d.assets.unshift(asset);logDemo(d,wall?"photo.submit":"media.upload");try{saveStudio(d)}catch(e){await removeMedia(id);throw e}return asset;
}
