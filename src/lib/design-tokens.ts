import type {CSSProperties} from "react";
import type {Settings} from "./studio";
export const themeNames = {
 lumiere:"Maison de Lumière",rosewater:"Rosewater Silk",apricot:"Apricot Pearl",lavenderDay:"Lavender Daylight",sunlit:"Sunlit Rosé",peach:"Peach Champagne",butter:"Buttercream Garden",bloom:"Peony Bloom",orchid:"Pearlescent Lilac",riviera:"Riviera Sky",matcha:"Fresh Matcha",coral:"Coral Éclat",ivory:"Ivory Luxury",emerald:"Royal Emerald",noir:"Modern Black",rose:"Blush Romance",champagne:"Champagne Atelier",terracotta:"Tuscan Sunset",midnight:"Midnight Blue",sage:"Garden Sage",porcelain:"French Porcelain",rosewood:"Rosewood Couture",peony:"Peony Silk",dustyrose:"Dusty Rose Époque",burgundy:"Burgundy Velvet",lilac:"Lavender Pearl",mocha:"Mocha Satin",couture:"Rose Couture",imperial:"Imperial Rose",nocturne:"Nocturne Velvet",gilded:"Champagne Pearl"
} as const;
export type Theme=keyof typeof themeNames;
export const themes=Object.keys(themeNames) as [Theme,...Theme[]];
type Palette={paper:string;surface:string;ink:string;primary:string;muted:string;accent:string;line:string;scene:string;envelope:[string,string,string];wax:[string,string];layout:"editorial"|"classic"|"modern";petals:"ivory"|"rose"|"gold"};
const p=(paper:string,surface:string,ink:string,primary:string,muted:string,accent:string,line:string,scene:string,envelope:Palette["envelope"],wax:Palette["wax"],layout:Palette["layout"],petals:Palette["petals"]="ivory"):Palette=>({paper,surface,ink,primary,muted,accent,line,scene,envelope,wax,layout,petals});
export const freshThemes=["lumiere","rosewater","apricot","lavenderDay","sunlit","peach","butter","bloom","orchid","riviera","matcha","coral"] as const;
export const palettes:Record<Theme,Palette>={
 lumiere:p("#fff8f4","#fffdfa","#492d36","#963b60","#73535e","#b98957","#ecd1d7","#fce8e7",["#fff1ec","#f4c9d6","#ce93a7"],["#f4dfb7","#bb8a52"],"editorial","rose"),
 rosewater:p("#fff7fa","#fffefe","#492d3b","#96446b","#75515f","#b98a70","#edccd8","#fce1ed",["#fff0f6","#f1c1d5","#d38eaa"],["#f5dfc8","#b98276"],"classic","rose"),
 apricot:p("#fff8ef","#fffefa","#50362e","#97553f","#795b50","#b78a59","#eed8c6","#ffe6d2",["#fff1dc","#f6d2b7","#cf9a79"],["#f5dfb6","#b78557"],"editorial","ivory"),
 lavenderDay:p("#faf7ff","#fffefe","#46324f","#79508e","#6a5a77","#ad895a","#e4d5ee","#f0e4fd",["#faf0ff","#dfcef4","#b19aca"],["#f4dfb8","#a88c60"],"modern","ivory"),
 sunlit:p("#fff7f4","#fffdfa","#492632","#9b365a","#79525d","#bf8059","#ead2ce","#fbe3e4",["#fff0e9","#f4bccd","#c77b95"],["#f2d69a","#ae8052"],"editorial","rose"),
 peach:p("#fff7ee","#fffdfa","#55352a","#9d553b","#795b4c","#b98a4b","#eed5be","#ffe1ca",["#fff1d9","#ffd0ae","#ca9276"],["#f5d8a0","#a87a48"],"editorial","rose"),
 butter:p("#fffae9","#fffef7","#48412b","#75601f","#71644c","#a38442","#e9dcb3","#fff0b9",["#fff8d7","#f5e2a0","#c7ac62"],["#f5daa3","#a37e43"],"classic","ivory"),
 bloom:p("#fff5f7","#fffcfc","#522838","#a03866","#785363","#bc875c","#f1cad9","#ffdce8",["#ffeef5","#f8b7ce","#c96b92"],["#f5d6a8","#b17c53"],"classic","rose"),
 orchid:p("#faf5ff","#fffaff","#42304f","#764897","#685778","#aa8759","#e5d5ef","#ecdcfd",["#f6eaff","#ddc5f3","#a58ac5"],["#e8cc9d","#94734f"],"editorial","ivory"),
 riviera:p("#f3faff","#fcfeff","#293d54","#32648a","#586b7a","#b18a53","#d4e5ee","#d9efff",["#eefaff","#bbdef4","#79a6c5"],["#f4d9a5","#a68255"],"modern","ivory"),
 matcha:p("#f5faee","#fdfff8","#35452d","#51733b","#607454","#ad8a4b","#dce8ca","#e5f4d0",["#f3fbe4","#cfe6ac","#91b477"],["#efd6a1","#8e7847"],"editorial","ivory"),
 coral:p("#fff5ed","#fffdf9","#5a3028","#a34036","#80584e","#bc8a4b","#efcdbd","#ffdacb",["#ffece1","#ffc4aa","#d57e72"],["#f6d6a4","#aa7848"],"modern","rose"),
 couture:p("#faf0ef","#fffbf7","#42242e","#683346","#73515a","#ad806a","#d8b6b6","#e8c9cf",["#f0d4d8","#d9a3b5","#9c6178"],["#dcb294","#8e4b58"],"editorial","rose"),
 imperial:p("#f7e8e9","#fff8f4","#3f202b","#68263e","#75505b","#ae805b","#d6b5b8","#e5c0cc",["#e6b5c9","#bd7896","#71334e"],["#e6be90","#986448"],"classic","rose"),
 nocturne:p("#ece4e9","#f9f3f5","#32212c","#422335","#72556a","#aa8965","#c9b0be","#b88eaa",["#9b6c88","#613f57","#342132"],["#debd83","#85603d"],"editorial","gold"),
 gilded:p("#f7f0e4","#fffdf6","#423323","#6b5035","#766750","#ae8b53","#d8c9ac","#e6d4b4",["#f6e8ca","#d8bf90","#a68a58"],["#ead09a","#8f6c3a"],"editorial","ivory"),
 ivory:p("#f8f5ee","#fffdf8","#312b24","#514331","#716658","#a48a57","#d9cdb6","#e6dccb",["#f5ead5","#e4d3b4","#c1a77f"],["#b98c52","#76512b"],"editorial"),
 emerald:p("#e7ebe3","#f8fbf5","#182d23","#15372c","#4c6256","#8e7549","#a3b5a7","#d6dfd5",["#577668","#315647","#183a2e"],["#caa96a","#806238"],"classic"),
 noir:p("#e9e6e1","#faf8f4","#252422","#20201f","#56554f","#957b4d","#b7afa0","#d8d2c9",["#4c4b47","#292a28","#161716"],["#c4a16d","#735130"],"modern","gold"),
 rose:p("#fbf0ee","#fff9f7","#513439","#78454d","#76585d","#b77b80","#d9bdba","#f0dcda",["#f4d6d1","#d9a9a7","#aa797c"],["#c48e87","#925858"],"classic","rose"),
 champagne:p("#f4ebd9","#fff8e9","#503e24","#70582c","#78694d","#a38447","#d7c29a","#eee0c5",["#eccc92","#c8a36a","#957044"],["#b38e63","#654828"],"editorial","gold"),
 terracotta:p("#f3e4d9","#fff6ed","#512d23","#854c38","#795749","#a3674e","#d3ac99","#e8cfc0",["#d99f82","#b66d52","#81402e"],["#e7bf87","#a16c39"],"modern"),
 midnight:p("#e5e9ed","#f6f8fa","#202e43","#263b57","#58687c","#a18755","#a9b8c8","#d6dee7",["#546a87","#2c425e","#14283e"],["#cfb27e","#8b693b"],"modern","gold"),
 sage:p("#e9ecdf","#f9faef","#3b4835","#536748","#65745e","#879361","#b7c0aa","#e1e6d7",["#c3cdb4","#9eae8d","#748264"],["#cbb487","#8b7244"],"editorial"),
 porcelain:p("#ebedf1","#fbfcff","#2e415a","#3d5777","#68778b","#7894b0","#c1cad9","#e5e9ef",["#f1f4f8","#cdd7e5","#93a9c3"],["#a7b9cd","#59758f"],"classic"),
 rosewood:p("#f6e8e8","#fff7f6","#4d292f","#713944","#75525a","#b37680","#d6b2b5","#e8cbd0",["#c98c99","#aa6276","#773649"],["#e1b6aa","#995a60"],"editorial","rose"),
 peony:p("#fff2f2","#fffafa","#4e3038","#853f58","#795761","#bd7e91","#e6c4cf","#f2d9e0",["#f5d0dc","#e1a8b9","#b97590"],["#d9a1ab","#a15772"],"classic","rose"),
 dustyrose:p("#f2e8e7","#fff9f7","#4d393d","#72505e","#775f65","#aa8190","#d4bfc3","#e5ccce",["#eac9d0","#c39aa7","#96697b"],["#c99aa0","#8e5b70"],"modern","rose"),
 burgundy:p("#f5e9e8","#fff8f4","#44242a","#601f35","#76505b","#a47854","#d5b4b9","#e2c6cb",["#8d4059","#6e203b","#45142a"],["#d6b484","#926343"],"classic","gold"),
 lilac:p("#f1ebf4","#fffaff","#45334e","#654778","#756380","#9b82ae","#d5c4de","#e5d9eb",["#e2cce9","#c3a5d0","#9676aa"],["#c2aed3","#806498"],"classic"),
 mocha:p("#f1e7df","#fff9f3","#49362f","#695043","#77665a","#ac886c","#d6c1b1","#e2d1c3",["#d8b8a2","#b58f77","#8a6554"],["#d0aa79","#88623d"],"editorial","gold")
};
/** Share theme application between Studio and Quick Settings; never overwrite content. */
export function applyTheme(w:Settings,theme:Theme){
 w.theme=theme;w.invitation.accent=palettes[theme].accent;w.invitation.customPalette=false;
 w.effects.petals=palettes[theme].petals;
 if(freshThemes.some(t=>t===theme))w.effects.stageSurface="sunlight";
}
export const foilOptions=[["champagne","Champagne gold"],["rose","Rose gold"],["pearl","Pearl emboss"]] as const;
export const cameraOptions=[["dolly","Dolly · tiến chậm"],["orbit","Orbit · đổi góc nhẹ"],["static","Tĩnh · chỉ mở thiệp"]] as const;
export const illuminationOptions=[["daylight","Daylight · ánh sáng tự nhiên"],["atelier","Atelier · ánh sáng nghiêng"],["soft","Soft · ánh sáng tán xạ"]] as const;
export const dissolveOptions=[["silk","Silk dissolve"],["classic","Classic fade"],["cut","Soft cut"]] as const;
export function designClasses(w:Settings){
 const i=w.invitation;return `wedding-root theme-${w.theme} paper-${i.paper} font-${i.font} identity-${i.identity} layout-${i.layout==="auto"?palettes[w.theme].layout:i.layout} highlight-${i.highlightFont} density-${i.density} frame-${i.frame} bodyfont-${i.bodyFont} stage-${w.effects.stageSurface} motion-${w.effects.motionProfile} finish-${w.effects.materialFinish} camera-${w.effects.openingCamera} light-${w.effects.stageLighting} material-${w.effects.material} atelier-${w.effects.atelierDetail}${freshThemes.some(t=>t===w.theme)?" fresh-palette":""}`;
}
export function designStyle(w:Settings):CSSProperties{
 const t=palettes[w.theme], i=w.invitation, custom=i.customPalette;
 const wax=w.effects.materialFinish==="rose"?["#e9afa7","#ae6776"]:w.effects.materialFinish==="pearl"?["#f8eadd","#c6aaa0"]:t.wax;
 const paper=custom?i.pageColor:t.paper, primary=custom?i.primaryColor:t.primary;
 return {"--paper":paper,"--ivory":t.surface,"--ink":t.ink,"--olive":primary,"--muted":t.muted,"--border":t.line,"--gold":i.accent,"--custom-accent":i.accent,"--scene":t.scene,"--env-light":t.envelope[0],"--env-mid":t.envelope[1],"--env-dark":t.envelope[2],"--wax-light":wax[0],"--wax-dark":wax[1],"--type-scale":i.typeScale,"--body-size":i.bodySize+"px","--theme-surface":t.surface,"--atelier-light":w.effects.atelierLight/100} as CSSProperties;
}
export const demoTracks=[
 {src:"/music/ngay-nang-ben-nhau.mp3",title:"Ngày nắng bên nhau",artist:"TU – hòa tấu Việt, bản gốc AI"},
 {src:"/music/vuon-xuan-co-doi.mp3",title:"Vườn xuân có đôi",artist:"TU – hòa tấu Việt, bản gốc AI"},
 {src:"/music/rose-couture.mp3",title:"Ngày đôi ta — Rose Couture",artist:"TU – hòa tấu Việt, bản gốc AI"},
 {src:"/music/our-forever.mp3",title:"Our Forever",artist:"Original instrumental demo"},
 {src:"/music/mai-ben-nhau.mp3",title:"Mãi bên nhau",artist:"TU – piano ballad demo gốc"},
 {src:"/music/thuong-mot-doi.mp3",title:"Thương một đời",artist:"TU – acoustic waltz demo gốc"},
 {src:"/music/ngay-minh-chung-doi.mp3",title:"Ngày mình chung đôi",artist:"TU – cinematic piano demo gốc"},
 {src:"/music/binh-yen-co-nhau.mp3",title:"Bình yên có nhau",artist:"TU – ambient ballad demo gốc"}
] as const;

export const paperCovers=["gatefold","ribbon","vellum","folio","envelope","heirloom","accordion"] as const;
export const welcomeCovers=["curtain","monogram","portrait","direct"] as const;
export const coverStyles=[...paperCovers,...welcomeCovers] as const;
export const coverNames:Record<typeof coverStyles[number],string>={gatefold:"Rose Gatefold",ribbon:"Silk Ribbon",vellum:"Vellum Reveal",folio:"Couture Folio",envelope:"Wax Envelope 3D",heirloom:"Heirloom Box",accordion:"Accordion Étoile",curtain:"Grand Theatre",monogram:"Monogram Lumière",portrait:"Portrait Première",direct:"Direct Editorial"};
export const coverDescriptions:Record<typeof coverStyles[number],string>={gatefold:"Hai cánh giấy ép kim mở đối xứng",ribbon:"Nơ satin tháo nhẹ từng lớp",vellum:"Lớp giấy mờ trượt khỏi thiệp",folio:"Bìa cứng mở lộ trang giấy",envelope:"Phong bì 3D và dấu sáp",heirloom:"Hộp lụa cứng, nắp bản lề và thiệp nâng ra",accordion:"Thiệp bốn lớp gấp mở như cánh hoa",curtain:"Rèm sân khấu mở vào câu chuyện",monogram:"Monogram ánh kim và màn sáng",portrait:"Khung ảnh điện ảnh mở vào lễ cưới",direct:"Vào thẳng nội dung, không màn mở"};
