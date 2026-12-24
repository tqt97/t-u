import {describe,it,expect} from "vitest";
import {historyOf,commit,undo,redo,fingerprint} from "../src/lib/draft-history";
import {gestureProgress,shouldOpen} from "../src/lib/physical-gesture";
import {defaultSettings,upgradeSettings,settingsSchema} from "../src/lib/studio";
import {paperCovers,palettes} from "../src/lib/design-tokens";
import {materialProfile} from "../src/lib/material-engine";
import {qualityBudget,invitationEngine} from "../src/lib/motion-policy";
import {readJson,BodyTooLarge} from "../src/lib/request-body";
describe("Maison de Lumière",()=>{
 it("retains prior theme and content, adds independent defaults",()=>{const old=structuredClone(defaultSettings);old.theme="sunlit";delete (old.effects as Partial<typeof old.effects>).audioFade;delete (old.effects as Partial<typeof old.effects>).directorLoop;delete (old.invitation as Partial<typeof old.invitation>).identity;const next=upgradeSettings(old);expect(next.theme).toBe("sunlit");expect(next.effects.audioFade).toBe(.45);expect(next.effects.directorLoop).toBe(true);expect(next.invitation.identity).toBe("signature");expect(palettes.lumiere.paper).toBe("#fff8f4")});
 it("undo/redo branches and caps retained snapshots",()=>{let h=historyOf(0);for(let i=1;i<30;i++)h=commit(h,i);expect(h.past).toHaveLength(20);h=undo(h);expect(h.present).toBe(28);expect(redo(h).present).toBe(29);expect(commit(h,100).future).toEqual([]);expect(fingerprint(h.present)).not.toBe(fingerprint(100))});
 it("supports seven directional gestures and clamps pull",()=>{for(const c of paperCovers){expect(gestureProgress(c,0,0,350)).toBe(0);expect(gestureProgress(c,0,-1000,350)).toBe(.8);expect(shouldOpen(gestureProgress(c,0,-100,350),0)).toBe(true)}expect(shouldOpen(.04,.01)).toBe(false);expect(shouldOpen(.16,.003)).toBe(true)});
 it("material and presence budgets are bounded",()=>{expect(materialProfile("satin").coat).toBeGreaterThan(materialProfile("cotton").coat);const e=defaultSettings.effects;expect(qualityBudget(e,{coarse:false,cores:8,effectiveType:"2g"}).level).toBe("eco");expect(qualityBudget(e,{coarse:false,cores:8,reducedMotion:true}).petals).toBe(0);expect(invitationEngine({...e,openingEngine:"webgl"},{coarse:false,cores:8,reducedMotion:true})).toBe("css")});
 it("rejects invalid audio fade and path dot-segments",()=>{expect(settingsSchema.safeParse({...defaultSettings,effects:{...defaultSettings.effects,audioFade:3}}).success).toBe(false);expect(settingsSchema.safeParse({...defaultSettings,hero:"/images/.."}).success).toBe(false)});
 it("bounds real UTF-8 bytes with missing length and parses valid JSON",async()=>{expect(await readJson(new Request("https://example.test",{method:"POST",body:'{"a":1}'}),16)).toEqual({a:1});await expect(readJson(new Request("https://example.test",{method:"POST",body:'{"s":"abçé"}'}),12)).rejects.toBeInstanceOf(BodyTooLarge)});
});
