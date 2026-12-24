import {fingerprint} from "./draft-history";
import {upgradeSettings,settingsSchema,type Settings} from "./studio";
const key=(mode:string)=>"tu-studio-draft-v21:"+mode;
export function writeDraft(mode:string,base:Settings,draft:Settings){
 const parsed=settingsSchema.parse(draft);
 localStorage.setItem(key(mode),JSON.stringify({version:1,base:fingerprint(base),savedAt:new Date().toISOString(),settings:parsed}));
}
export function readDraft(mode:string,base:Settings):{settings:Settings;stale:boolean}|null{
 try{const raw=localStorage.getItem(key(mode));if(!raw)return null;const value=JSON.parse(raw);if(value.version!==1)return null;return {settings:upgradeSettings(value.settings),stale:value.base!==fingerprint(base)}}catch{return null}
}
export function clearDraft(mode:string){localStorage.removeItem(key(mode))}
