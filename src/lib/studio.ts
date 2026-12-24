import {z} from "zod";
import {wedding} from "../config/wedding";
const str=(max=200)=>z.string().trim().max(max);
const path=z.string().max(4_100_000).refine(s=>/^\/(?:images|video|music)\/[a-zA-Z0-9_.-]+$/.test(s)&& !/(?:^|\/)\.{1,2}$/.test(s)||/^\/api\/media\/[a-f0-9-]{36}$/.test(s)||/^local-media:[a-f0-9-]{36}$/.test(s)||/^data:(?:image\/(?:jpeg|png|webp)|video\/mp4|audio\/(?:mpeg|mp4));base64,[A-Za-z0-9+/=]+$/.test(s),"Chỉ chấp nhận media đã tải lên.");
const iso=z.string().datetime({offset:true});
import {defaultTimeline} from "./opening-timeline";
import {themes,themeNames,coverStyles} from "./design-tokens";
export {themes,themeNames};
const timelineSchema=z.object({release:z.number().int().min(8).max(60),unfold:z.number().int().min(20).max(82),present:z.number().int().min(32).max(94)}).refine(t=>t.unfold-t.release>=8&&t.present-t.unfold>=8,"Các mốc timeline phải cách nhau ít nhất 8%.")
export const shotSchema=z.object({sourceIndex:z.number().int().min(0).max(8),duration:z.number().min(3).max(20),transition:z.number().min(.3).max(2.5),motion:z.enum(["varied","push","pull","pan","glide","reveal","static"]),focus:z.enum(["center","top","bottom"]),dissolve:z.enum(["silk","classic","cut"])});
export type StoryboardShot=z.infer<typeof shotSchema>;
export const effectsSchema=z.object({
 audioFade:z.number().min(0).max(2).default(.45),
 directorLoop:z.boolean().default(true),
 atelierDetail:z.enum(["heritage","realistic"]).default("realistic"),
 atelierReturn:z.number().min(100).max(600).default(280),
 atelierLight:z.number().min(0).max(100).default(70),
 material:z.enum(["cotton","satin","velvet","vellum"]).default("cotton"),
 performancePolicy:z.enum(["auto","premium","eco"]).default("auto"),
 timeline:timelineSchema.default(defaultTimeline),
 storyboard:z.array(shotSchema).max(9).refine(a=>new Set(a.map(s=>s.sourceIndex)).size===a.length,"Góc quay trùng lặp.").default([]),
 opening:z.enum(["atelier","classic","instant"]),
 coverStyle:z.enum(coverStyles).default("envelope"),stageSurface:z.enum(["sunlight","silk","linen","studio"]).default("silk"),stageLighting:z.enum(["daylight","atelier","soft"]).default("daylight"),heroControls:z.boolean().default(true),heroFocus:z.enum(["center","top","bottom"]).default("center"),materialFinish:z.enum(["champagne","rose","pearl"]).default("champagne"),openingCamera:z.enum(["dolly","orbit","static"]).default("dolly"),heroDissolve:z.enum(["silk","classic","cut"]).default("silk"),motionProfile:z.enum(["refined","balanced","minimal"]).default("refined"),ceremonyStyle:z.enum(["suite","classic"]).default("suite"),
 openingEngine:z.enum(["auto","webgl","css"]).default("auto"),webglQuality:z.enum(["adaptive","low","high"]).default("adaptive"),webglCamera:z.enum(["dolly","orbit","overhead"]).default("dolly"),webglLighting:z.enum(["warm","neutral","dramatic"]).default("warm"),webglShadows:z.boolean().default(true),webglFps:z.union([z.literal(30),z.literal(60)]).default(30),
 openingDuration:z.number().min(.7).max(15),
 openingGesture:z.enum(["both","tap","drag"]).default("both"),openingSound:z.boolean().default(false),openingSoundVolume:z.number().min(0).max(1).default(.45),openingSoundStyle:z.enum(["paper","silk","wax"]).default("paper"),handoffDuration:z.number().min(.1).max(1.5).default(.55),
 hero:z.enum(["cinematic","still","film"]),shotDuration:z.number().min(5).max(20),heroTransition:z.number().min(.3).max(2.5).default(1.4),heroEntrance:z.boolean().default(true),heroMotion:z.enum(["varied","push","pull","pan","glide","reveal","static"]).default("varied"),heroIntensity:z.number().min(0).max(16).default(8),heroVignette:z.number().min(0).max(85).default(42),heroGrading:z.enum(["natural","warm","noir"]).default("natural"),heroLetterbox:z.boolean().default(false),hoverTilt:z.boolean().default(true),
 petals:z.enum(["rose","ivory","gold","none"]),petalDensity:z.number().int().min(0).max(24),petalSpeed:z.number().min(6).max(24),introPetals:z.boolean(),heroPetals:z.boolean(),
 scrollReveal:z.boolean(),smoothScroll:z.boolean(),musicAutoplay:z.boolean(),musicVolume:z.number().min(0).max(1)
});
export const defaultEffects:z.infer<typeof effectsSchema>={audioFade:.45,directorLoop:true,atelierDetail:"realistic",atelierReturn:280,atelierLight:70,material:"cotton",performancePolicy:"auto",timeline:defaultTimeline,storyboard:[],opening:"atelier",coverStyle:"gatefold",stageSurface:"sunlight",stageLighting:"daylight",heroControls:true,heroFocus:"center",materialFinish:"champagne",openingCamera:"dolly",heroDissolve:"silk",motionProfile:"refined",ceremonyStyle:"suite",openingEngine:"auto",webglQuality:"adaptive",webglCamera:"dolly",webglLighting:"warm",webglShadows:true,webglFps:30,openingDuration:2.4,openingGesture:"both",openingSound:false,openingSoundVolume:0,openingSoundStyle:"paper",handoffDuration:.55,hero:"cinematic",shotDuration:9,heroTransition:1.4,heroEntrance:true,heroMotion:"glide",heroIntensity:5,heroVignette:28,heroGrading:"natural",heroLetterbox:false,hoverTilt:true,petals:"rose",petalDensity:8,petalSpeed:13,introPetals:true,heroPetals:true,scrollReveal:true,smoothScroll:false,musicAutoplay:true,musicVolume:.32};
const invitationSchema=z.object({identity:z.enum(["signature","heritage","minimal"]).default("signature"),headline:str(100),subtitle:str(200),button:str(40),seal:str(6).min(1),paper:z.enum(["linen","smooth","gold"]),font:z.enum(["editorial","classic","modern"]),highlightFont:z.enum(["italic","roman","script"]).default("italic"),layout:z.enum(["auto","editorial","classic","modern"]).default("auto"),density:z.enum(["airy","balanced","compact"]).default("balanced"),frame:z.enum(["arch","square","rounded"]).default("arch"),typeScale:z.number().min(.85).max(1.2).default(1),bodySize:z.number().int().min(13).max(18).default(15),bodyFont:z.enum(["beVietnam","system","serif"]).default("beVietnam"),customPalette:z.boolean().default(false),pageColor:z.string().regex(/^#[0-9a-fA-F]{6}$/).default("#f8f5ee"),primaryColor:z.string().regex(/^#[0-9a-fA-F]{6}$/).default("#514331"),accent:z.string().regex(/^#[0-9a-fA-F]{6}$/)});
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
 demoQR:z.boolean().default(true),photoWall:z.boolean(),analytics:z.boolean()
});
export type Settings=z.infer<typeof settingsSchema>;
export const defaultSettings:Settings=settingsSchema.parse({...wedding,theme:"lumiere",invitation:{headline:"Trân trọng kính mời",subtitle:"Đến dự lễ cưới của chúng mình",button:"Mở thiệp cưới",seal:"TU",paper:"linen",font:"editorial",accent:"#b98957"},photoWall:true,analytics:true});
/** Preserve user-customized v1.2 content; update only the old default branding. */
export function upgradeSettings(value:unknown):Settings{
 const p=settingsSchema.parse(value);
 p.effects.openingSound=false;p.effects.openingSoundVolume=0;
 for(const preset of p.designPresets){preset.effects.openingSound=false;preset.effects.openingSoundVolume=0;}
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
