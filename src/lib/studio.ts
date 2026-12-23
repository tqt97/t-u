import {z} from "zod";
import {wedding} from "../config/wedding";
const str=(max=200)=>z.string().trim().max(max);
const path=z.string().max(4_100_000).refine(s=>/^\/(?:images|video|music)\/[a-zA-Z0-9_.-]+$/.test(s)||/^\/api\/media\/[a-f0-9-]{36}$/.test(s)||/^local-media:[a-f0-9-]{36}$/.test(s)||/^data:(?:image\/(?:jpeg|png|webp)|video\/mp4|audio\/(?:mpeg|mp4));base64,[A-Za-z0-9+/=]+$/.test(s),"Chỉ chấp nhận media đã tải lên.");
const iso=z.string().datetime({offset:true});
export const themes=["ivory","emerald","noir","rose","champagne","terracotta","midnight","sage","porcelain"] as const;
export const themeNames:Record<typeof themes[number],string>={ivory:"Ivory Luxury",emerald:"Royal Emerald",noir:"Modern Black",rose:"Blush Romance",champagne:"Champagne Atelier",terracotta:"Tuscan Sunset",midnight:"Midnight Blue",sage:"Garden Sage",porcelain:"French Porcelain"};
export const effectsSchema=z.object({
 opening:z.enum(["atelier","classic","instant"]),
 openingEngine:z.enum(["auto","webgl","css"]).default("auto"),webglQuality:z.enum(["adaptive","low","high"]).default("adaptive"),webglCamera:z.enum(["dolly","orbit","overhead"]).default("dolly"),webglLighting:z.enum(["warm","neutral","dramatic"]).default("warm"),webglShadows:z.boolean().default(true),webglFps:z.union([z.literal(30),z.literal(60)]).default(30),
 openingDuration:z.number().min(.7).max(4),
 hero:z.enum(["cinematic","still","film"]),shotDuration:z.number().min(5).max(20),heroTransition:z.number().min(.3).max(2.5).default(1.4),heroEntrance:z.boolean().default(true),heroMotion:z.enum(["varied","push","pull","pan","static"]).default("varied"),heroIntensity:z.number().min(0).max(16).default(8),heroVignette:z.number().min(0).max(85).default(42),heroGrading:z.enum(["natural","warm","noir"]).default("natural"),heroLetterbox:z.boolean().default(false),hoverTilt:z.boolean().default(true),
 petals:z.enum(["rose","ivory","gold","none"]),petalDensity:z.number().int().min(0).max(24),petalSpeed:z.number().min(6).max(24),introPetals:z.boolean(),heroPetals:z.boolean(),
 scrollReveal:z.boolean(),smoothScroll:z.boolean(),musicAutoplay:z.boolean(),musicVolume:z.number().min(0).max(1)
});
export const defaultEffects:z.infer<typeof effectsSchema>={opening:"atelier",openingEngine:"auto",webglQuality:"adaptive",webglCamera:"dolly",webglLighting:"warm",webglShadows:true,webglFps:30,openingDuration:2.8,hero:"cinematic",shotDuration:9,heroTransition:1.4,heroEntrance:true,heroMotion:"varied",heroIntensity:8,heroVignette:42,heroGrading:"natural",heroLetterbox:false,hoverTilt:true,petals:"ivory",petalDensity:12,petalSpeed:13,introPetals:true,heroPetals:true,scrollReveal:true,smoothScroll:false,musicAutoplay:true,musicVolume:.55};
const invitationSchema=z.object({headline:str(100),subtitle:str(200),button:str(40),seal:str(6).min(1),paper:z.enum(["linen","smooth","gold"]),font:z.enum(["editorial","classic"]),accent:z.string().regex(/^#[0-9a-fA-F]{6}$/)});
export const designSchema=z.object({name:str(60).min(1),monogram:str(6).min(1).default("TU"),theme:z.enum(themes),invitation:invitationSchema,effects:effectsSchema});
export type DesignPreset=z.infer<typeof designSchema>;
export const segments=["Chưa phân nhóm","Nhà trai","Nhà gái","Bạn bè","Đồng nghiệp"] as const;
export const settingsSchema=z.object({
 groom:str(100).min(1),bride:str(100).min(1),monogram:str(6).min(1),date:iso,timezone:z.literal("Asia/Ho_Chi_Minh"),dateLabel:str(40).min(1),note:str(500),demo:z.boolean(),
 hero:path,cinemaShots:z.array(path).max(8).default([]),bridePhoto:path,groomPhoto:path,closingPhoto:path,
 music:z.object({src:path,title:str(100),artist:str(100)}),
 story:z.array(z.object({date:str(50),title:str(100),description:str(500)})).min(1).max(12),
 events:z.array(z.object({title:str(100),time:str(30),date:str(80),venue:str(150),address:str(200),mapQuery:str(300),start:iso,end:iso}).refine(e=>Date.parse(e.end)>Date.parse(e.start),"Giờ kết thúc phải sau giờ bắt đầu.")).length(2),
 gallery:z.array(z.object({src:path,alt:str(150)})).min(1).max(24),
 film:z.object({enabled:z.boolean(),src:path,poster:path}),
 gifts:z.array(z.object({label:str(100),holder:str(100),enabled:z.boolean(),bank:str(100),account:str(50),qr:z.union([path,z.literal("")])}).refine(g=>!g.enabled||Boolean(g.bank&&g.account&&g.qr),"Cần xác nhận thông tin ngân hàng và QR.")).length(2),
 thankYou:z.object({enabled:z.boolean(),autoAfterWedding:z.boolean(),message:str(700)}),
 theme:z.enum(themes),invitation:invitationSchema,effects:effectsSchema.default(defaultEffects),designPresets:z.array(designSchema).max(20).default([]),
 photoWall:z.boolean(),analytics:z.boolean()
});
export type Settings=z.infer<typeof settingsSchema>;
export const defaultSettings:Settings=settingsSchema.parse({...wedding,theme:"ivory",invitation:{headline:"Trân trọng kính mời",subtitle:"Đến dự lễ cưới của chúng mình",button:"Mở thiệp cưới",seal:"TU",paper:"linen",font:"editorial",accent:"#a48a57"},photoWall:true,analytics:true});
/** Preserve user-customized v1.2 content; update only the old default branding. */
export function upgradeSettings(value:unknown):Settings{
 const p=settingsSchema.parse(value);
 if(p.monogram==="QU")p.monogram="TU";
 if(p.invitation.seal==="QU")p.invitation.seal="TU";
 return p;
}
export type Asset={id:string;name:string;mime:string;size:number;url:string;wall:boolean;approved:boolean;caption:string;created_at:string};
export type Table={id:string;name:string;capacity:number};
export type GuestOps={invitation_id:string;segment:string;table_id:string|null;checked_in:number;name?:string;max_guests?:number};
export type Audit={id:string;action:string;role:string;created_at:string};
export type AnalyticsRow={id:string;event:string;value:number;created_at:string};
export type StudioData={settings:Settings;assets:Asset[];tables:Table[];ops:GuestOps[];audit:Audit[];analytics:AnalyticsRow[]};
export const defaultStudio=():StudioData=>({settings:structuredClone(defaultSettings),assets:[],tables:[],ops:[],audit:[],analytics:[]});
export const tableSchema=z.object({name:str(80).min(1),capacity:z.coerce.number().int().min(1).max(30)});
export const importSchema=z.array(z.object({name:str(100).min(2),max_guests:z.coerce.number().int().min(1).max(6),segment:z.enum(segments)})).min(1).max(250);
export function checkToken(input:string){try{return new URL(input).searchParams.get("invite")||""}catch{return input.trim()}}
export function capacityUsed(tableId:string,ops:GuestOps[],invitations:{id:string;max_guests:number;active:boolean}[],excluded?:string){return ops.filter(o=>o.table_id===tableId&&o.invitation_id!==excluded).reduce((n,o)=>n+(invitations.find(i=>i.id===o.invitation_id)?.max_guests||0),0)}
export function parseCsv(text:string):string[][] {
 const rows:string[][]=[];let row:string[]=[],value="",quoted=false;
 for(let i=0;i<text.length;i++){const c=text[i];if(c==='"'){if(quoted&&text[i+1]==='"'){value+='"';i++}else quoted=!quoted}else if(c===","&&!quoted){row.push(value);value=""}else if((c==="\n"||c==="\r")&&!quoted){if(c==="\r"&&text[i+1]==="\n")i++;row.push(value);if(row.some(Boolean))rows.push(row);row=[];value=""}else value+=c}
 if(quoted)throw Error("CSV có dấu ngoặc kép chưa đóng.");row.push(value);if(row.some(Boolean))rows.push(row);return rows;
}
