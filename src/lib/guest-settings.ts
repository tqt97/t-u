import type {Settings,StudioData} from "./studio";
const key="qu-studio-v12";

/** Server returns validated settings. Only edited local data needs the schema bundle. */
export async function loadGuestSettings():Promise<{settings:Settings;mode:"demo"|"live"}>{
 const res=await fetch("/api/settings",{signal:AbortSignal.timeout(5000)});
 if(!res.ok)throw Error("Không tải được cấu hình.");
 const data=await res.json() as {mode:string;settings:Settings};
 if(data.mode==="demo"){
  try{
   const raw=localStorage.getItem(key);
   if(raw){
    const parsed=JSON.parse(raw) as StudioData;
    if(JSON.stringify(parsed.settings)!==JSON.stringify(data.settings)){
     const {upgradeSettings}=await import("./studio");
     return {settings:upgradeSettings(parsed.settings),mode:"demo"};
    }
   }
  }catch{return {settings:data.settings,mode:"demo"}}
 }
 return {settings:data.settings,mode:data.mode==="demo"?"demo":"live"};
}

/** Preserve local analytics without loading Studio's Zod schema on the first paint. */
export async function trackGuest(w:Settings,event:string,value=1){
 try{
  const res=await fetch("/api/analytics",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({event,value}),keepalive:true});
  const data=await res.json();if(data.mode!=="demo")return;
  const raw=localStorage.getItem(key);
  const d:StudioData=raw?JSON.parse(raw):{settings:w,assets:[],tables:[],ops:[],audit:[],analytics:[]};
  d.analytics.unshift({id:crypto.randomUUID(),event,value,created_at:new Date().toISOString()});d.analytics=d.analytics.slice(0,1000);
  localStorage.setItem(key,JSON.stringify(d));
 }catch{/* analytics is best effort */}
}

export async function resolveGuestToken(token:string){
 if(!/^[a-f0-9]{64}$/.test(token))throw Error("Invalid invite");
 const res=await fetch("/api/invitation?"+new URLSearchParams({token}),{cache:"no-store"});const body=await res.json();
 if(!res.ok)throw Error("Invalid invite");
 const found=body.mode==="demo"?(await import("./demo")).findDemoInvite(token):body.invitation;
 if(!found)throw Error("Invalid invite");return found as {name:string;max_guests:number};
}

/** Decode only the chosen arrival background before committing its first frame.
 * The timeout keeps slow or missing assets from blocking the invitation. */
export async function warmArrivalMaterial(settings:Settings){
 if(settings.effects.coverStyle==="direct")return;
 const portrait=matchMedia("(max-width:600px) and (orientation:portrait)").matches;
 const surface=settings.effects.stageSurface;
 const urls=surface==="sunlight"?[portrait?"/textures/sunlit-stage-mobile.webp":"/textures/sunlit-stage.webp"]:surface==="silk"?[portrait?"/textures/haute-silk-mobile.webp":"/textures/haute-silk.webp"]:surface==="linen"?[portrait?"/textures/linen-mobile.webp":"/textures/linen-stage.webp"]:[];
 if(["gatefold","ribbon","vellum","folio","envelope","heirloom","accordion"].includes(settings.effects.coverStyle)){const grain=new Image();grain.src="/textures/paper-grain.webp";void grain.decode().catch(()=>{})}
 if(!urls.length)return;
 let timeout:ReturnType<typeof setTimeout>|undefined;
 try{await Promise.race([Promise.all(urls.map(url=>{const img=new Image();img.fetchPriority="high";img.src=url;return img.decode().catch(()=>{})})),new Promise<void>(resolve=>{timeout=setTimeout(resolve,200)})])}finally{if(timeout)clearTimeout(timeout)}
}
