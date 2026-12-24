import {z} from "zod";
import {designSchema,type Settings} from "./studio";
export const themePackageSchema=z.object({format:z.literal("tu-wedding-theme"),version:z.literal(2),design:designSchema});
export function buildThemePackage(w:Settings,name:string){
 return themePackageSchema.parse({format:"tu-wedding-theme",version:2,design:{name,monogram:w.monogram,theme:w.theme,invitation:w.invitation,effects:w.effects}});
}
export function readThemePackage(value:unknown){
 if(typeof value==="object"&&value!==null&&"format" in value)return themePackageSchema.parse(value).design;
 return designSchema.parse(value); // v1.x unwrapped presets
}
export function applyDesign(w:Settings,d:ReturnType<typeof readThemePackage>){
 w.monogram=d.monogram;w.theme=d.theme;w.invitation=structuredClone(d.invitation);w.effects=structuredClone(d.effects);
 w.effects.openingSound=false;w.effects.openingSoundVolume=0;
}
export function downloadTheme(w:Settings,name:string){
 const data=buildThemePackage(w,name);
 const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:"application/json"}));
 const a=document.createElement("a");a.href=url;a.download="tu-wedding-theme-v2.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
