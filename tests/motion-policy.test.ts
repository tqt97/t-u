import {describe,it,expect} from "vitest";
import {envelopeEngine} from "../src/lib/motion-policy";
import {defaultSettings,upgradeSettings,settingsSchema} from "../src/lib/studio";
import {coverStyles} from "../src/lib/design-tokens";
describe("v1.7 arrival contract",()=>{
 it("auto uses lightweight CSS on constrained or touch devices; explicit WebGL remains selectable",()=>{
  const e=defaultSettings.effects;
  expect(envelopeEngine(e,{coarse:true,cores:8})).toBe("css");
  expect(envelopeEngine(e,{coarse:false,cores:4})).toBe("css");
  expect(envelopeEngine(e,{coarse:false,cores:8,memory:2})).toBe("css");
  expect(envelopeEngine(e,{coarse:false,cores:8,saveData:true})).toBe("css");
  expect(envelopeEngine(e,{coarse:false,cores:8,memory:8})).toBe("webgl");
  expect(envelopeEngine({...e,openingEngine:"webgl"},{coarse:true,cores:4})).toBe("webgl");
 });
 it("migrates legacy effects without overwriting cover or theme",()=>{
  const old=structuredClone(defaultSettings);old.theme="emerald";old.effects.coverStyle="ribbon";
  delete (old.effects as Partial<typeof old.effects>).motionProfile;delete (old.effects as Partial<typeof old.effects>).stageSurface;
  const w=upgradeSettings(old);expect(w.effects.motionProfile).toBe("refined");expect(w.effects.stageSurface).toBe("silk");expect(w.theme).toBe("emerald");expect(w.effects.coverStyle).toBe("ribbon");
 });
 it("accepts all eleven entries, rejects unsupported design choices",()=>{
  for(const coverStyle of coverStyles)expect(settingsSchema.safeParse({...defaultSettings,effects:{...defaultSettings.effects,coverStyle}}).success).toBe(true);
  expect(coverStyles).toHaveLength(11);
  expect(settingsSchema.safeParse({...defaultSettings,effects:{...defaultSettings.effects,stageSurface:"arbitrary"}}).success).toBe(false);
 });
});
