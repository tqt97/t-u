import {describe,it,expect} from "vitest";
import {settingsSchema,defaultSettings,upgradeSettings,designSchema} from "../src/lib/studio";
import {themes,palettes,designClasses,designStyle,demoTracks} from "../src/lib/design-tokens";
import {existsSync} from "node:fs";
describe("v1.8 sunlit couture design",()=>{
 it("extracts a full palette and maps every theme to a valid layout",()=>{
  expect(themes).toHaveLength(31);
  for(const theme of themes){const w={...defaultSettings,theme};const style=designStyle(w) as Record<string,string>;expect(style["--paper"]).toBe(palettes[theme].paper);expect(style["--olive"]).toBe(palettes[theme].primary);expect(designClasses(w)).toContain("layout-"+palettes[theme].layout);}
 });
 it("preserves explicit overrides",()=>{const w=structuredClone(defaultSettings);w.invitation.layout="modern";w.invitation.customPalette=true;w.invitation.primaryColor="#90636d";w.invitation.pageColor="#fff0f3";expect(designClasses(w)).toContain("layout-modern");expect(designStyle(w)).toMatchObject({"--paper":"#fff0f3","--olive":"#90636d"});});
 it("migrates v1.4 JSON without new database columns",()=>{const old=JSON.parse(JSON.stringify(defaultSettings));for(const k of ["openingGesture","openingSound","openingSoundVolume","openingSoundStyle","handoffDuration"])delete old.effects[k];for(const k of ["layout","highlightFont","density","frame","typeScale","bodySize","customPalette","pageColor","primaryColor"])delete old.invitation[k];delete old.demoQR;const w=upgradeSettings(old);expect(w.invitation.layout).toBe("auto");expect(w.effects.openingGesture).toBe("both");expect(w.demoQR).toBe(true);});
 it("accepts long opening and roundtrips preset while rejecting invalid ranges",()=>{const w=structuredClone(defaultSettings);w.effects.openingDuration=15;expect(settingsSchema.safeParse(w).success).toBe(true);const p=designSchema.parse({name:"Signature",monogram:w.monogram,theme:"peony",invitation:w.invitation,effects:w.effects});expect(designSchema.parse(JSON.parse(JSON.stringify(p)))).toEqual(p);w.effects.openingDuration=15.1;expect(settingsSchema.safeParse(w).success).toBe(false);});
 it("migrates legacy silent covers without overwriting the selected theme",()=>{const old=structuredClone(defaultSettings);old.theme="emerald";old.effects.openingSound=true;delete (old.effects as Partial<typeof old.effects>).coverStyle;const migrated=upgradeSettings(old);expect(migrated.theme).toBe("emerald");expect(migrated.effects.coverStyle).toBe("envelope");expect(migrated.effects.openingSound).toBe(false);expect(defaultSettings.theme).toBe("lumiere");expect(defaultSettings.effects.coverStyle).toBe("gatefold")});
 it("ships each demo track and non-payment QR fixture",()=>{for(const track of demoTracks)expect(existsSync("public"+track.src)).toBe(true);expect(existsSync("public/textures/rose-petal.webp")).toBe(true);expect(existsSync("public/images/demo-qr.png")).toBe(true)});
});

describe("Sunlit collection",()=>{
 it("has all bright themes, preserves user settings and applies coordinated surfaces",async()=>{
  const {freshThemes,applyTheme}=await import("../src/lib/design-tokens");
  const w=structuredClone(defaultSettings);w.groom="Custom";w.effects.openingDuration=6;
  for(const t of freshThemes){applyTheme(w,t);expect(w.effects.stageSurface).toBe("sunlight");expect(w.invitation.accent).toBe(palettes[t].accent);expect(designClasses(w)).toContain("fresh-palette");expect(w.groom).toBe("Custom");expect(w.effects.openingDuration).toBe(6)}
 });
 it("retrofits new camera and finish controls into older settings",()=>{
  const w=structuredClone(defaultSettings);const e=w.effects as Partial<typeof w.effects>;
  delete e.materialFinish;delete e.openingCamera;delete e.heroDissolve;
  const migrated=upgradeSettings(w);expect(migrated.effects.materialFinish).toBe("champagne");expect(migrated.effects.openingCamera).toBe("dolly");expect(migrated.effects.heroDissolve).toBe("silk");
 });
});

it("maintains readable contrast for all fresh theme text tokens",async()=>{
 const {freshThemes}=await import("../src/lib/design-tokens");
 const luminance=(hex:string)=>{const [r,g,b]=hex.slice(1).match(/.{2}/g)!.map(c=>parseInt(c,16)/255).map(c=>c<=.04045?c/12.92:((c+.055)/1.055)**2.4);return .2126*r+.7152*g+.0722*b};
 for(const t of freshThemes)for(const c of [palettes[t].ink,palettes[t].primary,palettes[t].muted])expect((luminance(palettes[t].paper)+.05)/(luminance(c)+.05)).toBeGreaterThanOrEqual(4.5);
});

it("keeps Vietnamese commercial song suggestions separate from playable tracks",async()=>{
 const {vietnameseSongs}=await import("../src/lib/music-catalog");
 expect(vietnameseSongs).toHaveLength(12);
 expect(new Set(vietnameseSongs.map(t=>t.title)).size).toBe(12);
 expect(vietnameseSongs.every(t=>!("src" in t))).toBe(true);
});
