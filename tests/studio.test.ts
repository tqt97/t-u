import {describe,it,expect} from "vitest";
import {defaultSettings,settingsSchema,parseCsv,capacityUsed,checkToken,importSchema} from "../src/lib/studio";
describe("Studio domain",()=>{
 it("validates default content",()=>expect(settingsSchema.safeParse(defaultSettings).success).toBe(true));
 it("rejects unknown theme and unsafe media path",()=>{expect(settingsSchema.safeParse({...defaultSettings,theme:"purple"}).success).toBe(false);expect(settingsSchema.safeParse({...defaultSettings,hero:"javascript:alert(1)"}).success).toBe(false)});
 it("validates event dates",()=>expect(settingsSchema.safeParse({...defaultSettings,events:defaultSettings.events.map(e=>({...e,end:e.start}))}).success).toBe(false));
 it("does not allow enabled gift without bank details",()=>expect(settingsSchema.safeParse({...defaultSettings,gifts:defaultSettings.gifts.map(g=>({...g,enabled:true}))}).success).toBe(false));
 it("parses quoted CSV and CRLF",()=>expect(parseCsv('name,max_guests,segment\r\n"Minh, Lan",2,Bạn bè')).toEqual([["name","max_guests","segment"],["Minh, Lan","2","Bạn bè"]]));
 it("rejects oversize import guest cap",()=>expect(importSchema.safeParse([{name:"Minh",max_guests:7,segment:"Bạn bè"}]).success).toBe(false));
 it("extracts invite token from link",()=>expect(checkToken("https://example.com/?invite=abc")).toBe("abc"));
 it("calculates reserved seats and excludes current guest",()=>expect(capacityUsed("t",[{invitation_id:"g",segment:"Bạn bè",table_id:"t",checked_in:0}],[{id:"g",max_guests:3,active:false}])).toBe(3));
});
import {defaultEffects,upgradeSettings,themes} from "../src/lib/studio";
describe("v1.3 settings",()=>{
 it("migrates old settings with TU branding and default effects",()=>{const old={...defaultSettings,monogram:"QU",invitation:{...defaultSettings.invitation,seal:"QU"},effects:undefined,designPresets:undefined};const next=upgradeSettings(old);expect(next.monogram).toBe("TU");expect(next.invitation.seal).toBe("TU");expect(next.effects).toEqual(defaultEffects);expect(next.designPresets).toEqual([])});
 it("all nine themes validate",()=>{for(const theme of themes)expect(settingsSchema.safeParse({...defaultSettings,theme}).success).toBe(true)});
 it("validates presets and density limits",()=>{expect(settingsSchema.safeParse({...defaultSettings,effects:{...defaultEffects,petalDensity:25}}).success).toBe(false);expect(settingsSchema.safeParse({...defaultSettings,designPresets:[{name:"My Design",theme:"rose",invitation:defaultSettings.invitation,effects:defaultEffects}]}).success).toBe(true)});
 it("validates IndexedDB media reference",()=>expect(settingsSchema.safeParse({...defaultSettings,hero:"local-media:12345678-1234-1234-1234-123456789abc"}).success).toBe(true));
});
