import {describe,it,expect} from "vitest";
import {settingsSchema,defaultSettings,upgradeSettings,designSchema} from "../src/lib/studio";
import {themes,palettes,designClasses,designStyle,demoTracks} from "../src/lib/design-tokens";
import {existsSync} from "node:fs";
describe("v1.7 haute couture design",()=>{
 it("extracts a full palette and maps every theme to a valid layout",()=>{
  expect(themes).toHaveLength(19);
  for(const theme of themes){const w={...defaultSettings,theme};const style=designStyle(w) as Record<string,string>;expect(style["--paper"]).toBe(palettes[theme].paper);expect(style["--olive"]).toBe(palettes[theme].primary);expect(designClasses(w)).toContain("layout-"+palettes[theme].layout);}
 });
 it("preserves explicit overrides",()=>{const w=structuredClone(defaultSettings);w.invitation.layout="modern";w.invitation.customPalette=true;w.invitation.primaryColor="#90636d";w.invitation.pageColor="#fff0f3";expect(designClasses(w)).toContain("layout-modern");expect(designStyle(w)).toMatchObject({"--paper":"#fff0f3","--olive":"#90636d"});});
 it("migrates v1.4 JSON without new database columns",()=>{const old=JSON.parse(JSON.stringify(defaultSettings));for(const k of ["openingGesture","openingSound","openingSoundVolume","openingSoundStyle","handoffDuration"])delete old.effects[k];for(const k of ["layout","highlightFont","density","frame","typeScale","bodySize","customPalette","pageColor","primaryColor"])delete old.invitation[k];delete old.demoQR;const w=upgradeSettings(old);expect(w.invitation.layout).toBe("auto");expect(w.effects.openingGesture).toBe("both");expect(w.demoQR).toBe(true);});
 it("accepts long opening and roundtrips preset while rejecting invalid ranges",()=>{const w=structuredClone(defaultSettings);w.effects.openingDuration=15;expect(settingsSchema.safeParse(w).success).toBe(true);const p=designSchema.parse({name:"Signature",monogram:w.monogram,theme:"peony",invitation:w.invitation,effects:w.effects});expect(designSchema.parse(JSON.parse(JSON.stringify(p)))).toEqual(p);w.effects.openingDuration=15.1;expect(settingsSchema.safeParse(w).success).toBe(false);});
 it("migrates legacy silent covers without overwriting the selected theme",()=>{const old=structuredClone(defaultSettings);old.theme="emerald";old.effects.openingSound=true;delete (old.effects as Partial<typeof old.effects>).coverStyle;const migrated=upgradeSettings(old);expect(migrated.theme).toBe("emerald");expect(migrated.effects.coverStyle).toBe("envelope");expect(migrated.effects.openingSound).toBe(false);expect(defaultSettings.theme).toBe("couture");expect(defaultSettings.effects.coverStyle).toBe("gatefold")});
 it("ships each demo track and non-payment QR fixture",()=>{for(const track of demoTracks)expect(existsSync("public"+track.src)).toBe(true);expect(existsSync("public/textures/rose-petal.webp")).toBe(true);expect(existsSync("public/images/demo-qr.png")).toBe(true)});
});
