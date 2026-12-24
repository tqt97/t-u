import type {Settings} from "./studio";
import {applyTheme} from "./design-tokens";
export const recipes=[
 {id:"lumiere",name:"Maison de Lumière",description:"Rose champagne · cotton ép kim · ánh sáng tươi",theme:"lumiere",cover:"gatefold",finish:"champagne",lighting:"daylight",motion:"glide"},
 {id:"joaillerie",name:"Rose Joaillerie",description:"Hộp lụa rose gold · mở chậm, ánh ngọc",theme:"bloom",cover:"heirloom",finish:"rose",lighting:"daylight",motion:"glide"},
 {id:"maison",name:"Maison Étoile",description:"Hộp lụa champagne · ánh sáng nghiêng",theme:"sunlit",cover:"heirloom",finish:"champagne",lighting:"atelier",motion:"glide"},
 {id:"jardin",name:"Jardin Étoile",description:"Thiệp gấp hoa · hồng mẫu đơn",theme:"bloom",cover:"accordion",finish:"rose",lighting:"daylight",motion:"reveal"},
 {id:"pearl",name:"Pearl Atelier",description:"Giấy mờ ngọc trai · ánh sáng mềm",theme:"orchid",cover:"vellum",finish:"pearl",lighting:"soft",motion:"pull"},
 {id:"riviera",name:"Riviera Première",description:"Ảnh vòm editorial · ánh sáng ngày",theme:"riviera",cover:"portrait",finish:"champagne",lighting:"daylight",motion:"pan"}
] as const;
export type RecipeId=typeof recipes[number]["id"];
/** Apply only coordinated presentation settings; do not touch wedding details, media, or guests. */
export function applyRecipe(w:Settings,id:RecipeId){
 const r=recipes.find(x=>x.id===id);if(!r)return;
 applyTheme(w,r.theme);w.effects.coverStyle=r.cover;w.effects.materialFinish=r.finish;w.effects.stageLighting=r.lighting;w.effects.heroMotion=r.motion;
 w.effects.hero="cinematic";w.effects.heroDissolve="silk";w.effects.heroControls=true;w.effects.opening="atelier";w.effects.motionProfile="refined";w.effects.openingDuration=3;
 if(id==="lumiere"){w.invitation.identity="signature";w.invitation.font="editorial";w.invitation.highlightFont="italic";w.invitation.bodySize=16;w.invitation.density="airy";w.effects.material="cotton";w.effects.timeline={release:24,unfold:59,present:85};w.effects.openingDuration=3.2;w.effects.heroIntensity=4;w.effects.performancePolicy="auto";}
 if(id==="joaillerie"){w.effects.material="satin";w.effects.timeline={release:28,unfold:62,present:87};w.effects.openingDuration=3.8;w.effects.openingCamera="orbit";w.effects.webglCamera="orbit";}
}
